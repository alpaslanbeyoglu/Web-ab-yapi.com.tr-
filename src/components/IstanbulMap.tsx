import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Project, CompanyInfo } from '../types';
import {
  MapPin,
  Building2,
  Calendar,
  ArrowRight,
  Navigation,
  ExternalLink,
  CheckCircle2,
  X,
} from 'lucide-react';
import L from 'leaflet';

interface IstanbulMapProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
  selectedDistrict?: string;
  selectedNeighborhood?: string;
  companyInfo?: CompanyInfo;
  compact?: boolean;
}

function getDeliveryYearLabel(project: Project): string {
  if (project.deliveryDate && project.deliveryDate.trim().length >= 4) {
    return project.deliveryDate.trim().slice(0, 4);
  }
  return project.status === 'completed' ? 'Teslim Edildi' : 'Devam Ediyor';
}

function getUnitsLabel(project: Project): string {
  if (typeof project.totalUnits === 'number' && project.totalUnits > 0) {
    return `${project.totalUnits} Daire`;
  }
  return project.type || 'Konut';
}

export const IstanbulMap: React.FC<IstanbulMapProps> = ({
  projects,
  onSelectProject,
  selectedDistrict = 'Tümü',
  selectedNeighborhood = 'Tümü',
  compact = false,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [activeProject, setActiveProject] = useState<Project | null>(projects[0] || null);
  const [floatingCardProject, setFloatingCardProject] = useState<Project | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'ongoing' | 'completed'>('all');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesDistrict = selectedDistrict === 'Tümü' || p.district === selectedDistrict;
      const matchesNeighborhood =
        selectedNeighborhood === 'Tümü' || p.neighborhood === selectedNeighborhood;
      const matchesType =
        filterType === 'all' ||
        (filterType === 'ongoing' && p.status === 'ongoing') ||
        (filterType === 'completed' && p.status === 'completed');
      return matchesDistrict && matchesNeighborhood && matchesType;
    });
  }, [projects, selectedDistrict, selectedNeighborhood, filterType]);

  // Keep activeProject valid when filters change
  useEffect(() => {
    if (filteredProjects.length === 0) {
      setActiveProject(null);
      setFloatingCardProject(null);
      return;
    }
    if (!activeProject || !filteredProjects.some((p) => p.id === activeProject.id)) {
      setActiveProject(filteredProjects[0]);
    }
    if (floatingCardProject && !filteredProjects.some((p) => p.id === floatingCardProject.id)) {
      setFloatingCardProject(null);
    }
  }, [filteredProjects, activeProject, floatingCardProject]);

  // 1. Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const container = mapContainerRef.current as unknown as { _leaflet_id?: unknown };
    if (container._leaflet_id) {
      container._leaflet_id = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [41.0048, 28.9337],
      zoom: 15,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | AB Yapı Proje Haritası',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    // Close floating card if user taps empty map area
    map.on('click', () => {
      setFloatingCardProject(null);
    });

    // Ensure tiles size correctly inside modals or animated containers
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersLayerRef.current = null;
    };
  }, []);

  // 2. Render / update markers cleanly without rebuilding the entire map
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    const createProjectMarkerIcon = (status: string, isSelected: boolean) => {
      const isOngoing = status === 'ongoing';

      if (isOngoing) {
        const size = isSelected ? 36 : 28;
        return L.divIcon({
          html: `
            <div style="position: relative; width: ${size}px; height: ${size}px; display: flex; align-items: center; justify-content: center;">
              <div style="
                position: relative;
                width: ${size - 4}px;
                height: ${size - 4}px;
                background: linear-gradient(135deg, #10b981, #059669);
                border: 2.5px solid white;
                border-radius: 50%;
                box-shadow: 0 3px 12px rgba(16, 185, 129, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                transform: ${isSelected ? 'scale(1.18)' : 'scale(1)'};
                transition: transform 0.2s ease;
              ">
                <span style="width: 6px; height: 6px; background-color: white; border-radius: 50%;"></span>
              </div>
            </div>
          `,
          className: 'custom-leaflet-marker',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });
      }

      const size = isSelected ? 34 : 26;
      return L.divIcon({
        html: `
          <div style="
            width: ${size}px;
            height: ${size}px;
            background: ${isSelected ? 'linear-gradient(135deg, #d97706, #b45309)' : 'linear-gradient(135deg, #2563eb, #1d4ed8)'};
            border: 2.5px solid white;
            border-radius: 50%;
            box-shadow: ${isSelected ? '0 4px 14px rgba(217, 119, 6, 0.75)' : '0 3px 10px rgba(37, 99, 235, 0.6)'};
            display: flex;
            align-items: center;
            justify-content: center;
            transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
            transition: transform 0.2s ease;
          ">
            <span style="width: 6px; height: 6px; background-color: white; border-radius: 50%;"></span>
          </div>
        `,
        className: 'custom-leaflet-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });
    };

    const createOfficeMarkerIcon = () => {
      return L.divIcon({
        html: `
          <div style="
            width: 34px;
            height: 34px;
            background: #111315;
            border: 2.5px solid #f59e0b;
            border-radius: 50%;
            box-shadow: 0 4px 14px rgba(245, 158, 11, 0.55);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fbbf24;
          ">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/>
              <path d="M9 22v-4h6v4"/>
              <path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/>
              <path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/>
              <path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>
            </svg>
          </div>
        `,
        className: 'custom-leaflet-marker',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
    };

    // 1. Add Office Marker
    const officeLat = 41.004813;
    const officeLng = 28.933724;
    const officeMarker = L.marker([officeLat, officeLng], {
      icon: createOfficeMarkerIcon(),
      zIndexOffset: 900,
    }).addTo(layerGroup);

    officeMarker.bindPopup(`
      <div style="font-family: system-ui; width: 200px; text-align: left; padding: 4px;">
        <div style="font-size: 10px; font-weight: 800; color: #d97706; text-transform: uppercase;">OFİSİMİZ</div>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">AB Yapı Kocamustafapaşa Ofisi</div>
        <div style="font-size: 11px; color: #64748b; margin-top: 2px;">Kocamustafapaşa Cad. Çınar Sk. No: 2B, Fatih / İstanbul</div>
      </div>
    `);

    // 2. Add Project Markers
    filteredProjects.forEach((proj) => {
      const isSelected = floatingCardProject?.id === proj.id || activeProject?.id === proj.id;
      const marker = L.marker([proj.lat, proj.lng], {
        icon: createProjectMarkerIcon(proj.status, isSelected),
        zIndexOffset: isSelected ? 800 : 100,
      }).addTo(layerGroup);

      marker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        setActiveProject(proj);
        setFloatingCardProject(proj);
        map.panTo([proj.lat, proj.lng], { animate: true, duration: 0.35 });
      });
    });
  }, [filteredProjects, activeProject, floatingCardProject]);

  // 3. Fit bounds only when the filtered project set changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const bounds = L.latLngBounds([]);
    filteredProjects.forEach((p) => bounds.extend([p.lat, p.lng]));
    if (selectedNeighborhood === 'Tümü') {
      bounds.extend([41.004813, 28.933724]);
    }

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
    }
  }, [filteredProjects, selectedNeighborhood]);

  // Shared floating interactive card when a building marker is tapped on the map
  const renderFloatingCard = () => {
    if (!floatingCardProject) return null;
    const deliveryYear = getDeliveryYearLabel(floatingCardProject);
    const unitsLabel = getUnitsLabel(floatingCardProject);

    return (
      <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:w-[350px] z-[500] bg-[#111315]/95 text-stone-100 rounded-2xl border border-stone-700/90 shadow-2xl p-3.5 animate-fadeIn">
        <div className="flex items-start gap-3">
          <img
            src={floatingCardProject.featuredImage}
            alt={floatingCardProject.title}
            className="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-700 bg-stone-800"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-amber-400 truncate">
                  {floatingCardProject.neighborhood}
                </p>
                <h4 className="font-bold text-sm text-white leading-snug truncate">
                  {floatingCardProject.title}
                </h4>
              </div>
              <button
                onClick={() => setFloatingCardProject(null)}
                className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Kartı Kapat"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-300">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{deliveryYear}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Building2 className="w-3 h-3 text-teal-400 shrink-0" aria-hidden="true" />
                <span>{unitsLabel}</span>
              </span>
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <button
                onClick={() => onSelectProject?.(floatingCardProject)}
                className="flex-1 min-h-[38px] px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Detay</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${floatingCardProject.lat},${floatingCardProject.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-2.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium text-xs rounded-lg inline-flex items-center justify-center gap-1 transition-colors"
                title="Yol Tarifi"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Yol Tarifi</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (compact) {
    return (
      <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl overflow-hidden border border-stone-700 bg-stone-900">
        <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-10" />
        <div className="absolute top-2.5 left-2.5 z-[400] bg-[#111315]/90 text-stone-200 text-[11px] font-medium px-2.5 py-1 rounded-lg border border-stone-700/80 pointer-events-none">
          Yapıya dokunarak kartı açın ({filteredProjects.length} proje)
        </div>
        {renderFloatingCard()}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
      {/* Map Control Bar & Color Legend */}
      <div className="p-4 sm:p-5 bg-[#111315] text-white flex flex-wrap items-center justify-between gap-4 border-b border-stone-800">
        <div>
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2 font-outfit">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>AB Yapı Proje Lokasyon Haritası</span>
          </h3>
          <p className="text-xs text-stone-400">
            Haritadaki bir yapıya dokunarak proje kartını görüntüleyin
          </p>
        </div>

        {/* Legend & Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-800 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-600 border border-white"></span>
              <span className="text-stone-300">Bitmiş</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 border border-white"></span>
              <span className="text-emerald-300">Devam Eden</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-stone-950 border border-amber-400"></span>
              <span className="text-amber-300">Ofisimiz</span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800 text-xs font-semibold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'all' ? 'bg-amber-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              Tümü ({projects.length})
            </button>
            <button
              onClick={() => setFilterType('completed')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'completed' ? 'bg-blue-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              Bitmiş ({projects.filter((p) => p.status === 'completed').length})
            </button>
            <button
              onClick={() => setFilterType('ongoing')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'ongoing' ? 'bg-emerald-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              Devam Eden ({projects.filter((p) => p.status === 'ongoing').length})
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[500px]">
        {/* Leaflet Map Canvas + Floating Building Card */}
        <div className="lg:col-span-2 relative h-[430px] lg:h-auto min-h-[460px] bg-stone-100">
          <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-10" />
          {renderFloatingCard()}
        </div>

        {/* Selected Project Card Sidebar */}
        <div className="p-5 bg-stone-50 border-t lg:border-t-0 lg:border-l border-stone-200 flex flex-col justify-between">
          {activeProject ? (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-md group">
                <img
                  src={activeProject.featuredImage}
                  alt={activeProject.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shadow-md inline-flex items-center gap-1.5 ${
                      activeProject.status === 'completed'
                        ? 'bg-blue-600 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-white"></span>
                    {activeProject.status === 'completed' ? 'Bitmiş Proje' : 'Devam Eden'}
                  </span>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-teal-800 uppercase tracking-wide">
                  {activeProject.district} · {activeProject.neighborhood}
                </div>
                <h4 className="font-bold text-stone-950 text-lg font-outfit leading-snug">
                  {activeProject.title}
                </h4>
                <p className="text-xs text-stone-600 mt-1 flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeProject.address}</span>
                </p>

                {/* Delivery Year & Unit Count */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-white border border-stone-200 rounded-xl p-2.5">
                    <span className="text-[10px] text-stone-500 block">Teslim Yılı</span>
                    <span className="text-xs font-bold text-stone-900">
                      {getDeliveryYearLabel(activeProject)}
                    </span>
                  </div>
                  <div className="bg-white border border-stone-200 rounded-xl p-2.5">
                    <span className="text-[10px] text-stone-500 block">Kapasite</span>
                    <span className="text-xs font-bold text-stone-900">
                      {getUnitsLabel(activeProject)}
                    </span>
                  </div>
                </div>
              </div>

              {activeProject.features && activeProject.features.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {activeProject.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activeProject.lat},${activeProject.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] py-2.5 px-4 bg-teal-800 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Google Haritalar&apos;da Yol Tarifi Al</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-stone-400 text-xs">
              Haritadaki bir yapıya dokunarak proje detaylarını görüntüleyin.
            </div>
          )}

          {activeProject && onSelectProject && (
            <button
              onClick={() => onSelectProject(activeProject)}
              className="mt-4 w-full min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Detay</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
