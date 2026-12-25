import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  Navigation,
  MapPin,
  X,
  ExternalLink,
  Footprints,
  Car,
  ShieldCheck,
  ArrowRight,
  List,
  Map as MapIcon,
  RefreshCw,
} from 'lucide-react';
import { Project, CompanyInfo } from '../types';
import { IstanbulMap } from './IstanbulMap';
import { useConsent } from '../context/ConsentContext';

interface LiveCompassRadarProps {
  projects: Project[];
  companyInfo: CompanyInfo;
  onSelectProject?: (project: Project) => void;
  setActiveTab?: (tab: string) => void;
  onOpenMapWithNeighborhood?: (neighborhood: string) => void;
}

type PermissionStatus = 'idle' | 'requesting' | 'granted' | 'denied';

interface LocationPoint {
  id: string;
  name: string;
  type: 'office' | 'project';
  address: string;
  district: string;
  neighborhood?: string;
  lat: number;
  lng: number;
  image?: string;
  status?: string;
  projectRef?: Project;
}

const FAR_DISTANCE_METERS = 10000; // 10 km threshold for outside Fatih

function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3;
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

function calculateBearing(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);

  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

function getCardinalDirectionTR(bearing: number): string {
  const directions = [
    { label: 'Kuzey', min: 337.5, max: 360 },
    { label: 'Kuzey', min: 0, max: 22.5 },
    { label: 'Kuzeydoğu', min: 22.5, max: 67.5 },
    { label: 'Doğu', min: 67.5, max: 112.5 },
    { label: 'Güneydoğu', min: 112.5, max: 157.5 },
    { label: 'Güney', min: 157.5, max: 202.5 },
    { label: 'Güneybatı', min: 202.5, max: 247.5 },
    { label: 'Batı', min: 247.5, max: 292.5 },
    { label: 'Kuzeybatı', min: 292.5, max: 337.5 },
  ];

  for (const d of directions) {
    if (bearing >= d.min && bearing < d.max) {
      return d.label;
    }
  }
  return 'Kuzey';
}

function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

function getEstimatedTimes(meters: number): { walking: string; driving: string } {
  const walkingMin = Math.max(1, Math.round(meters / 80));
  const walkingStr =
    walkingMin > 60
      ? `${Math.floor(walkingMin / 60)} sa ${walkingMin % 60} dk`
      : `${walkingMin} dk yürüme`;

  const drivingMin = Math.max(1, Math.round(meters / 416));
  const drivingStr =
    drivingMin > 60
      ? `${Math.floor(drivingMin / 60)} sa ${drivingMin % 60} dk`
      : `${drivingMin} dk araçla`;

  return { walking: walkingStr, driving: drivingStr };
}

export const LiveCompassRadar: React.FC<LiveCompassRadarProps> = ({
  projects,
  companyInfo,
  onSelectProject,
  setActiveTab,
  onOpenMapWithNeighborhood,
}) => {
  const { openPolicyModal } = useConsent();
  const [permissionStatus, setPermissionStatus] = useState<PermissionStatus>('idle');
  const [showPrePrompt, setShowPrePrompt] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [showLabel, setShowLabel] = useState<boolean>(true);
  const [selectedTargetId, setSelectedTargetId] = useState<string>('auto');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('Tümü');
  const [fallbackTab, setFallbackTab] = useState<'list' | 'map'>('list');

  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
    accuracy?: number;
  } | null>(null);

  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);

  const watchIdRef = useRef<number | null>(null);
  const labelTimerRef = useRef<number | null>(null);

  const scheduleLabelHide = useCallback((durationMs: number = 5000) => {
    if (labelTimerRef.current !== null) {
      window.clearTimeout(labelTimerRef.current);
    }
    setShowLabel(true);
    labelTimerRef.current = window.setTimeout(() => {
      setShowLabel(false);
      labelTimerRef.current = null;
    }, durationMs);
  }, []);

  // Show label on initial load, fade smoothly after 5 seconds
  useEffect(() => {
    scheduleLabelHide(5000);
    return () => {
      if (labelTimerRef.current !== null) {
        window.clearTimeout(labelTimerRef.current);
      }
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [scheduleLabelHide]);

  // Neighborhood list derived from projects
  const neighborhoods = useMemo(
    () => ['Tümü', ...Array.from(new Set(projects.map((p) => p.neighborhood).filter(Boolean)))],
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (selectedNeighborhood === 'Tümü') return projects;
    return projects.filter((p) => p.neighborhood === selectedNeighborhood);
  }, [projects, selectedNeighborhood]);

  // Build project destinations + office
  const allDestinations: LocationPoint[] = useMemo(() => {
    const list: LocationPoint[] = projects.map((proj) => ({
      id: proj.id,
      name: proj.title,
      type: 'project',
      address: proj.address,
      district: proj.district,
      neighborhood: proj.neighborhood,
      lat: proj.lat,
      lng: proj.lng,
      image: proj.featuredImage,
      status: proj.status === 'completed' ? 'Tamamlandı' : 'Devam Ediyor',
      projectRef: proj,
    }));

    list.push({
      id: 'office',
      name: `${companyInfo.name} Cerrahpaşa Ofisi`,
      type: 'office',
      address: companyInfo.address,
      district: companyInfo.district,
      neighborhood: 'Cerrahpaşa Mah.',
      lat: 41.004813,
      lng: 28.933724,
      status: 'Ofisimiz',
    });

    return list;
  }, [projects, companyInfo]);

  // Compute live distances only when real user location is active
  const computedTargets = useMemo(() => {
    if (!userLocation) return [];
    return allDestinations
      .map((dest) => {
        const distance = calculateHaversineDistance(
          userLocation.lat,
          userLocation.lng,
          dest.lat,
          dest.lng
        );
        const bearing = calculateBearing(
          userLocation.lat,
          userLocation.lng,
          dest.lat,
          dest.lng
        );
        return {
          ...dest,
          distance,
          bearing,
          cardinal: getCardinalDirectionTR(bearing),
          formattedDistance: formatDistance(distance),
          times: getEstimatedTimes(distance),
        };
      })
      .sort((a, b) => a.distance - b.distance);
  }, [allDestinations, userLocation]);

  // Nearest actual project (for headline & >10km check)
  const nearestProject = useMemo(() => {
    return computedTargets.find((t) => t.type === 'project') || null;
  }, [computedTargets]);

  const isOutsideFatihFar = Boolean(
    nearestProject && nearestProject.distance > FAR_DISTANCE_METERS
  );

  // Current active target for compass needle
  const currentTarget = useMemo(() => {
    if (computedTargets.length === 0) return null;
    if (selectedTargetId === 'auto') {
      return nearestProject || computedTargets[0];
    }
    return computedTargets.find((t) => t.id === selectedTargetId) || nearestProject || computedTargets[0];
  }, [computedTargets, selectedTargetId, nearestProject]);

  const needleRotation = useMemo(() => {
    if (!currentTarget) return 0;
    if (deviceHeading !== null) {
      return (currentTarget.bearing - deviceHeading + 360) % 360;
    }
    return currentTarget.bearing;
  }, [currentTarget, deviceHeading]);

  // Handle compass orientation events only after user triggers permission flow
  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    let heading: number | null = null;
    const anyEvent = event as unknown as { webkitCompassHeading?: number };

    if (typeof anyEvent.webkitCompassHeading === 'number' && !isNaN(anyEvent.webkitCompassHeading)) {
      heading = anyEvent.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && !isNaN(event.alpha)) {
      heading = (360 - event.alpha) % 360;
    }

    if (heading !== null) {
      setDeviceHeading(Math.round(heading));
    }
  }, []);

  const enableCompassSensors = useCallback(async () => {
    try {
      const DeviceOrientationEventAny = DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (typeof DeviceOrientationEventAny?.requestPermission === 'function') {
        const res = await DeviceOrientationEventAny.requestPermission();
        if (res === 'granted') {
          window.addEventListener('deviceorientation', handleOrientation, true);
        }
      } else {
        window.addEventListener(
          'deviceorientationabsolute' as unknown as keyof WindowEventMap,
          handleOrientation as unknown as EventListener,
          true
        );
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    } catch {
      // Orientation sensors optional
    }
  }, [handleOrientation]);

  useEffect(() => {
    return () => {
      if (typeof window === 'undefined') return;
      window.removeEventListener(
        'deviceorientationabsolute' as unknown as keyof WindowEventMap,
        handleOrientation as unknown as EventListener,
        true
      );
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [handleOrientation]);

  // Explicit user-initiated location request (NEVER called on page load!)
  const requestUserLocation = useCallback(() => {
    setShowPrePrompt(false);

    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setPermissionStatus('denied');
      setIsModalOpen(true);
      return;
    }

    setPermissionStatus('requesting');
    enableCompassSensors();

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        setPermissionStatus('granted');
        setIsModalOpen(true);
        scheduleLabelHide(5000);

        // Start continuous watch only after user explicitly granted access
        if (watchIdRef.current !== null) {
          navigator.geolocation.clearWatch(watchIdRef.current);
        }
        watchIdRef.current = navigator.geolocation.watchPosition(
          (watchPos) => {
            setUserLocation({
              lat: watchPos.coords.latitude,
              lng: watchPos.coords.longitude,
              accuracy: watchPos.coords.accuracy,
            });
          },
          () => {
            // Keep last known position quietly
          },
          { enableHighAccuracy: true, maximumAge: 5000 }
        );
      },
      () => {
        setUserLocation(null);
        setPermissionStatus('denied');
        setIsModalOpen(true);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [enableCompassSensors, scheduleLabelHide]);

  const handleCompassButtonClick = () => {
    if (permissionStatus === 'idle') {
      setShowPrePrompt(true);
      return;
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    if (permissionStatus === 'granted' && nearestProject) {
      scheduleLabelHide(5000);
    }
  };

  const handleOpenProjectDetail = (proj: Project) => {
    setIsModalOpen(false);
    onSelectProject?.(proj);
  };

  const handleOpenFullMap = (neighborhood: string) => {
    setIsModalOpen(false);
    if (onOpenMapWithNeighborhood) {
      onOpenMapWithNeighborhood(neighborhood);
    } else if (setActiveTab) {
      setActiveTab('map');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Compute floating single-line label text
  const labelText = useMemo(() => {
    if (permissionStatus === 'granted' && nearestProject) {
      if (isOutsideFatihFar) {
        return `Fatih'te ${projects.length} projemiz var`;
      }
      return `Sana En Yakın Projemiz · ${nearestProject.formattedDistance}`;
    }
    return 'Sana En Yakın Projemiz';
  }, [permissionStatus, nearestProject, isOutsideFatihFar, projects.length]);

  const isLocationActive = permissionStatus === 'granted' && userLocation !== null;

  return (
    <>
      {/* 1. FLOATING BOTTOM-LEFT COMPASS BUTTON + AUTO-HIDING SINGLE-LINE LABEL */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-40 flex items-center gap-2 pointer-events-none select-none">
        <button
          onClick={handleCompassButtonClick}
          aria-label="Sana En Yakın Projemiz - Konum Pusulası"
          title={labelText}
          className="pointer-events-auto group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#1A1C1E] text-amber-400 shadow-[0_12px_28px_rgba(0,0,0,0.45)] border border-stone-700 hover:border-amber-500/80 transition-all duration-150 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <Compass
            className={`w-6 h-6 text-amber-400 transition-transform duration-300 group-hover:rotate-45 ${
              permissionStatus === 'requesting' ? 'animate-spin' : ''
            }`}
            aria-hidden="true"
          />
          {/* Location Status Indicator Dot: Green when active, Gray when inactive/denied */}
          <span
            aria-label={isLocationActive ? 'Konum aktif' : 'Konum kapalı'}
            className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#1A1C1E] transition-colors duration-200 ${
              isLocationActive ? 'bg-emerald-500' : 'bg-stone-400'
            }`}
          />
        </button>

        {/* Single-line label that smoothly fades away after 5 seconds; never overlaps right-side WhatsApp button */}
        <AnimatePresence>
          {showLabel && !isModalOpen && !showPrePrompt && (
            <motion.button
              type="button"
              onClick={handleCompassButtonClick}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="pointer-events-auto bg-[#1A1C1E]/95 hover:bg-stone-900 text-stone-100 border border-stone-700/90 px-3.5 min-h-[40px] rounded-full shadow-xl text-xs font-semibold whitespace-nowrap truncate max-w-[calc(100vw-10.75rem)] sm:max-w-[290px] cursor-pointer text-left"
            >
              {labelText}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* 2. PRE-PERMISSION INFO BOX (Shown BEFORE browser geolocation prompt) */}
      <AnimatePresence>
        {showPrePrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="compass-preprompt-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-sm bg-[#1A1C1E] border border-stone-700/90 text-stone-100 rounded-2xl shadow-2xl p-6 space-y-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 id="compass-preprompt-title" className="text-base font-bold font-outfit text-white">
                    Sana En Yakın Projemiz
                  </h3>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    Sana en yakın projemizi göstermek için konumuna ihtiyacımız var. Konum bilginiz yalnızca cihazınızda hesaplanır, sunucuya kaydedilmez.
                  </p>
                  <button
                    type="button"
                    onClick={() => openPolicyModal('kvkk')}
                    className="text-xs font-medium text-amber-400 hover:text-amber-300 underline underline-offset-2 cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={requestUserLocation}
                  className="flex-1 min-h-[48px] px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Devam
                </button>
                <button
                  onClick={() => setShowPrePrompt(false)}
                  className="flex-1 min-h-[48px] px-4 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-sm rounded-xl border border-stone-700 transition-colors cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAIN COMPASS MODAL (Granted View OR Denied Fallback with List + Map + Mahalle Seç) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Sana En Yakın AB Yapı Projeleri"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-lg bg-[#1A1C1E] border border-stone-700/90 text-stone-100 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between gap-3 bg-stone-900/60">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-400 shrink-0">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold font-outfit text-white text-base leading-tight truncate">
                      Sana En Yakın Projemiz
                    </h3>
                    <p className="text-xs text-stone-400 flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isLocationActive ? 'bg-emerald-500' : 'bg-stone-400'
                        }`}
                      />
                      <span className="truncate">
                        {isLocationActive
                          ? isOutsideFatihFar
                            ? `Fatih'te ${projects.length} projemiz var`
                            : 'Canlı konum aktif'
                          : 'Konum izni kapalı · Manuel inceleme'}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCloseModal}
                  className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Kapat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
                {isLocationActive && nearestProject ? (
                  <>
                    {/* Top Highlight Banner: Exact User-Requested Message */}
                    <div className="bg-stone-900 border border-amber-500/40 rounded-2xl p-4 space-y-2">
                      {isOutsideFatihFar ? (
                        <>
                          <p className="text-base font-bold font-outfit text-white">
                            Fatih&apos;te {projects.length} projemiz var
                          </p>
                          <p className="text-xs text-stone-300 leading-relaxed">
                            Şu an Fatih bölgesinin dışındasınız. Tamamlanan tüm yapılarımızı harita üzerinde veya mahalle seçerek inceleyebilirsiniz.
                          </p>
                          <div className="pt-1 flex flex-wrap gap-2">
                            <button
                              onClick={() => handleOpenFullMap('Tümü')}
                              className="min-h-[42px] px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <MapIcon className="w-4 h-4" aria-hidden="true" />
                              <span>Fatih Haritasında Gör</span>
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-sm sm:text-base font-bold font-outfit text-white">
                            Sana en yakın proje:{' '}
                            <span className="text-amber-400">
                              {nearestProject.name}, {nearestProject.formattedDistance}
                            </span>
                          </p>
                          <p className="text-xs text-stone-400">
                            {nearestProject.address}
                          </p>
                        </>
                      )}
                    </div>

                    {/* Interactive Compass Dial & Selected Target Card (When within 10km) */}
                    {!isOutsideFatihFar && currentTarget && (
                      <>
                        <div className="flex flex-col items-center py-1">
                          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full border-2 border-amber-500/35 bg-stone-950 flex items-center justify-center shadow-xl">
                            <div className="absolute inset-2 rounded-full border border-dashed border-amber-500/20" />
                            <span className="absolute top-2 text-[10px] font-bold text-amber-400">K</span>
                            <span className="absolute bottom-2 text-[10px] font-bold text-stone-500">G</span>
                            <span className="absolute right-2.5 text-[10px] font-bold text-stone-500">D</span>
                            <span className="absolute left-2.5 text-[10px] font-bold text-stone-500">B</span>

                            <div
                              className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out pointer-events-none"
                              style={{ transform: `rotate(${needleRotation}deg)` }}
                            >
                              <div className="flex flex-col items-center justify-center">
                                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[34px] border-b-amber-500" />
                                <div className="w-5 h-5 rounded-full bg-amber-400 border-2 border-stone-950 -my-2 z-10" />
                                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[24px] border-t-stone-600" />
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center gap-2.5 text-center">
                            <div className="bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-800">
                              <span className="text-[10px] text-stone-400 block">Mesafe</span>
                              <span className="text-xs font-mono font-bold text-amber-400">
                                {currentTarget.formattedDistance}
                              </span>
                            </div>
                            <div className="bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-800">
                              <span className="text-[10px] text-stone-400 block">Yön</span>
                              <span className="text-xs font-mono font-bold text-stone-200">
                                {Math.round(currentTarget.bearing)}° ({currentTarget.cardinal})
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1 min-w-0">
                              <span className="text-[11px] font-semibold text-amber-400">
                                {currentTarget.neighborhood || currentTarget.district}
                              </span>
                              <h4 className="text-base font-bold text-white leading-tight">
                                {currentTarget.name}
                              </h4>
                              <p className="text-xs text-stone-400 flex items-start gap-1">
                                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{currentTarget.address}</span>
                              </p>
                            </div>
                            <span className="text-sm font-mono font-bold text-amber-400 bg-stone-950 px-2.5 py-1.5 rounded-xl border border-stone-800 shrink-0">
                              {currentTarget.formattedDistance}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-2 bg-stone-950 p-2 rounded-xl text-stone-300">
                              <Footprints className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                              <span>{currentTarget.times.walking}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-stone-950 p-2 rounded-xl text-stone-300">
                              <Car className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                              <span>{currentTarget.times.driving}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2">
                            {currentTarget.projectRef && (
                              <button
                                onClick={() => handleOpenProjectDetail(currentTarget.projectRef!)}
                                className="flex-1 min-h-[44px] px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <span>Detay</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <a
                              href={`https://www.google.com/maps/dir/?api=1&destination=${currentTarget.lat},${currentTarget.lng}&origin=${userLocation.lat},${userLocation.lng}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 min-h-[44px] px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-100 font-semibold text-xs rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <Navigation className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                              <span>Yol Tarifi</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Nearby / Fatih Projects Quick List */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-stone-400 font-medium">
                        <span>
                          {isOutsideFatihFar ? 'Fatih Projelerimiz:' : 'Yakınınızdaki Diğer Yapılar:'}
                        </span>
                        <button
                          onClick={() => handleOpenFullMap('Tümü')}
                          className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                        >
                          Haritada Gör
                        </button>
                      </div>

                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {computedTargets
                          .filter((item) => item.type === 'project')
                          .slice(0, 8)
                          .map((item) => (
                            <button
                              key={item.id}
                              onClick={() => {
                                if (isOutsideFatihFar && item.projectRef) {
                                  handleOpenProjectDetail(item.projectRef);
                                } else {
                                  setSelectedTargetId(item.id);
                                }
                              }}
                              className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                !isOutsideFatihFar && currentTarget?.id === item.id
                                  ? 'bg-amber-500/15 border-amber-500/50 text-white'
                                  : 'bg-stone-900/70 border-stone-800 text-stone-300 hover:border-stone-700'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">{item.name}</div>
                                <div className="text-[11px] text-stone-400 truncate">
                                  {item.neighborhood || item.district}
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                {!isOutsideFatihFar ? (
                                  <span className="text-xs font-mono font-bold text-amber-400">
                                    {item.formattedDistance}
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-semibold text-amber-400">
                                    Detay
                                  </span>
                                )}
                              </div>
                            </button>
                          ))}
                      </div>
                    </div>
                  </>
                ) : (
                  /* DENIED / NO-LOCATION GRACEFUL FALLBACK: Mahalle Seç + Liste + Harita */
                  <div className="space-y-4">
                    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3">
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                        Konum izni olmadan da Fatih&apos;teki tüm <strong>{projects.length} projemizi</strong> mahalle seçerek liste veya harita üzerinde inceleyebilirsiniz.
                      </p>

                      {/* Mahalle Seç Control */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="flex-1">
                          <label htmlFor="compass-neighborhood-select" className="sr-only">
                            Mahalle seç
                          </label>
                          <select
                            id="compass-neighborhood-select"
                            value={selectedNeighborhood}
                            onChange={(e) => setSelectedNeighborhood(e.target.value)}
                            className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs font-semibold focus:outline-2 focus:outline-amber-500 cursor-pointer"
                          >
                            {neighborhoods.map((n) => (
                              <option key={n} value={n}>
                                {n === 'Tümü' ? 'Mahalle seç (Tümü)' : n}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          onClick={requestUserLocation}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5 border border-stone-700 transition-colors cursor-pointer shrink-0"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                          <span>Konumu Tekrar Dene</span>
                        </button>
                      </div>
                    </div>

                    {/* Liste / Harita Switcher */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800">
                        <button
                          onClick={() => setFallbackTab('list')}
                          className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            fallbackTab === 'list'
                              ? 'bg-amber-600 text-white'
                              : 'text-stone-400 hover:text-white'
                          }`}
                        >
                          <List className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Liste ({filteredProjects.length})</span>
                        </button>
                        <button
                          onClick={() => setFallbackTab('map')}
                          className={`px-3.5 min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                            fallbackTab === 'map'
                              ? 'bg-amber-600 text-white'
                              : 'text-stone-400 hover:text-white'
                          }`}
                        >
                          <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Harita</span>
                        </button>
                      </div>

                      <button
                        onClick={() => handleOpenFullMap(selectedNeighborhood)}
                        className="text-xs font-semibold text-amber-400 hover:text-amber-300 cursor-pointer"
                      >
                        Tam Haritaya Git
                      </button>
                    </div>

                    {fallbackTab === 'list' ? (
                      <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                        {filteredProjects.map((proj) => (
                          <div
                            key={proj.id}
                            className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 flex items-center gap-3 hover:border-stone-700 transition-colors"
                          >
                            <img
                              src={proj.featuredImage}
                              alt={proj.title}
                              loading="lazy"
                              className="w-14 h-14 rounded-lg object-cover shrink-0 border border-stone-700 bg-stone-800"
                            />
                            <div className="min-w-0 flex-1">
                              <span className="text-[11px] font-semibold text-amber-400 block truncate">
                                {proj.neighborhood}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                                {proj.title}
                              </h4>
                              <p className="text-[11px] text-stone-400 truncate">
                                {proj.deliveryDate
                                  ? proj.deliveryDate.slice(0, 4)
                                  : proj.status === 'completed'
                                  ? 'Teslim Edildi'
                                  : 'Devam Ediyor'}
                                {proj.totalUnits ? ` · ${proj.totalUnits} Daire` : ''}
                              </p>
                            </div>
                            <button
                              onClick={() => handleOpenProjectDetail(proj)}
                              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                            >
                              Detay
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <IstanbulMap
                        projects={projects}
                        selectedNeighborhood={selectedNeighborhood}
                        onSelectProject={handleOpenProjectDetail}
                        compact
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-3 bg-stone-950 border-t border-stone-800 text-center text-[11px] text-stone-400 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                <span>Konum bilginiz yalnızca cihazınızda hesaplanır, sunucuya kaydedilmez.</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
