import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Project } from '../types';
import { Language } from '../context/LanguageContext';
import {
  MapPin,
  Navigation,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Map as MapIcon,
} from 'lucide-react';

interface FatihNeighborhoodShowcaseProps {
  projects: Project[];
  language: Language;
  onViewAllProjects: () => void;
  onOpenFullMap: () => void;
}

const OFFICE_COORDS: [number, number] = [41.004813, 28.933724];

function shortNeighborhood(name: string): string {
  return name.replace(/\s*Mah\.?$/i, '').trim();
}

export function isCustomProjectPhoto(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && !trimmed.startsWith('data:image/svg+xml');
}

export const FatihNeighborhoodShowcase: React.FC<FatihNeighborhoodShowcaseProps> = ({
  projects,
  language,
  onViewAllProjects,
  onOpenFullMap,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const neighborhoods = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      const key = p.neighborhood || p.district;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('ALL');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (selectedNeighborhood === 'ALL') return projects;
    return projects.filter((p) => (p.neighborhood || p.district) === selectedNeighborhood);
  }, [projects, selectedNeighborhood]);

  const activeProject = useMemo(() => {
    return visibleProjects.find((p) => p.id === selectedProjectId) || visibleProjects[0] || null;
  }, [visibleProjects, selectedProjectId]);

  // Keep selection valid when neighborhood filter changes
  useEffect(() => {
    if (visibleProjects.length > 0 && !visibleProjects.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(visibleProjects[0].id);
    }
  }, [visibleProjects, selectedProjectId]);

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
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap | AB Yapı',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 180);

    return () => {
      window.clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersLayerRef.current = null;
    };
  }, []);

  // 2. Sync markers when filtered list or active selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // Office subtle marker
    const officeIcon = L.divIcon({
      html: `
        <div style="
          background: #1A1C1E;
          border: 2px solid #B88746;
          border-radius: 9999px;
          padding: 3px 9px;
          color: #D0A468;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.04em;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(26,28,30,0.4);
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        ">AB OFİS</div>
      `,
      className: 'custom-leaflet-marker',
      iconSize: [64, 24],
      iconAnchor: [32, 12],
    });
    L.marker(OFFICE_COORDS, { icon: officeIcon, zIndexOffset: 200 }).addTo(layerGroup);

    // Project markers
    visibleProjects.forEach((proj, idx) => {
      const isSelected = activeProject?.id === proj.id;
      const size = isSelected ? 34 : 24;
      const icon = L.divIcon({
        html: `
          <div style="
            width: ${size}px;
            height: ${size}px;
            background: ${isSelected ? 'linear-gradient(135deg, #B88746, #825824)' : '#1A1C1E'};
            border: 2px solid ${isSelected ? '#F7F5F0' : '#D0A468'};
            border-radius: 50%;
            box-shadow: ${isSelected ? '0 6px 16px rgba(154,107,47,0.55)' : '0 3px 8px rgba(26,28,30,0.45)'};
            display: flex;
            align-items: center;
            justify-content: center;
            color: #F7F5F0;
            font-family: 'IBM Plex Mono', monospace;
            font-size: ${isSelected ? '11px' : '9px'};
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.18s ease;
          ">${String(idx + 1).padStart(2, '0')}</div>
        `,
        className: 'custom-leaflet-marker',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([proj.lat, proj.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : 100,
      }).addTo(layerGroup);

      marker.on('click', () => {
        setSelectedProjectId(proj.id);
      });
    });
  }, [visibleProjects, activeProject]);

  // 3. Fit bounds cleanly when neighborhood filter changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || visibleProjects.length === 0) return;

    if (visibleProjects.length === 1) {
      map.flyTo([visibleProjects[0].lat, visibleProjects[0].lng], 17, { duration: 0.55 });
    } else {
      const bounds = L.latLngBounds(visibleProjects.map((p) => [p.lat, p.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 16, animate: true });
    }
  }, [selectedNeighborhood, visibleProjects]);

  const handleSelectProjectRow = (proj: Project) => {
    setSelectedProjectId(proj.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([proj.lat, proj.lng], 17, { duration: 0.45 });
    }
  };

  const handleCopyAddress = (e: React.MouseEvent, proj: Project) => {
    e.stopPropagation();
    navigator.clipboard.writeText(proj.address);
    setCopiedId(proj.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const labels = {
    tr: {
      all: 'Tümü',
      fullMap: 'Tam Ekran Harita',
      archiveCta: 'Tüm Referans Arşivini İncele',
      directions: 'Yol Tarifi',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      selectedBuilding: 'Seçili Referans Yapı',
      buildingUnit: 'Referans Yapı',
      completed: 'Teslim Edildi',
      ongoing: 'Devam Ediyor',
      allNeighborhoodsTitle: 'Fatih Geneli Kayıtlı Yapılar',
      mapHint: 'Haritadaki noktalara veya listedeki adreslere dokunun',
    },
    en: {
      all: 'All',
      fullMap: 'Full Screen Map',
      archiveCta: 'Browse Full Reference Archive',
      directions: 'Directions',
      copy: 'Copy',
      copied: 'Copied',
      selectedBuilding: 'Selected Reference Building',
      buildingUnit: 'Reference Buildings',
      completed: 'Delivered',
      ongoing: 'Ongoing',
      allNeighborhoodsTitle: 'Registered Buildings Across Fatih',
      mapHint: 'Select any pin on the map or address in the list',
    },
    ar: {
      all: 'الكل',
      fullMap: 'خريطة كاملة',
      archiveCta: 'تصفح الأرشيف المرجعي الكامل',
      directions: 'الاتجاهات',
      copy: 'نسخ',
      copied: 'تم النسخ',
      selectedBuilding: 'المبنى المرجعي المحدد',
      buildingUnit: 'مبانٍ مرجعية',
      completed: 'تم التسليم',
      ongoing: 'قيد التنفيذ',
      allNeighborhoodsTitle: 'المباني المسجلة في الفاتح',
      mapHint: 'اضغط على أي نقطة على الخريطة أو عنوان في القائمة',
    },
  }[language];

  return (
    <div className="space-y-4">
      {/* Clean Neighborhood Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedNeighborhood('ALL')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer press-feedback ${
            selectedNeighborhood === 'ALL'
              ? 'bg-[#1A1C1E] text-white'
              : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400 hover:text-stone-950'
          }`}
        >
          {labels.all}
        </button>

        {neighborhoods.map(([nh, count]) => {
          const isActive = selectedNeighborhood === nh;
          return (
            <button
              key={nh}
              type="button"
              onClick={() => setSelectedNeighborhood(nh)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 press-feedback ${
                isActive
                  ? 'bg-[#1A1C1E] text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:border-stone-400 hover:text-stone-950'
              }`}
            >
              <span>{shortNeighborhood(nh)}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-amber-400' : 'text-stone-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 12-Column Interactive Map + Architectural Address Directory Split */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left 7 Cols: Live Fatih Mini Map */}
        <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] border-b lg:border-b-0 lg:border-r border-stone-200 bg-stone-100">
          <div ref={mapContainerRef} className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] z-10" />

          {/* Subtle Top-Right Full Map Link */}
          <div className="absolute top-3 right-3 z-[400]">
            <button
              type="button"
              onClick={onOpenFullMap}
              className="bg-[#1A1C1E]/92 hover:bg-[#1A1C1E] text-stone-100 border border-stone-700/80 px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap press-feedback"
            >
              <MapIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{labels.fullMap}</span>
            </button>
          </div>

          {/* Selected Building Architectural Overlay Card */}
          {activeProject && (
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-sm z-[400] bg-[#1A1C1E]/95 backdrop-blur-xs text-stone-100 rounded-xl border border-stone-700/80 p-3.5 shadow-xl space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-amber-400 font-medium">
                  {labels.selectedBuilding}
                </span>
                <span className="font-mono text-stone-400 tabular-nums">
                  {activeProject.lat.toFixed(4)}, {activeProject.lng.toFixed(4)}
                </span>
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-white font-outfit leading-snug">
                  {activeProject.title}
                </h3>
                <p className="text-xs text-stone-300 mt-0.5 leading-snug">
                  {activeProject.address}
                </p>
              </div>

              <div className="pt-1 flex items-center gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activeProject.lat},${activeProject.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 press-feedback"
                >
                  <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{labels.directions}</span>
                  <ExternalLink className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={(e) => handleCopyAddress(e, activeProject)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
                >
                  {copiedId === activeProject.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                      <span className="text-amber-400">{labels.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                      <span>{labels.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 5 Cols: Clean Neighborhood Reference Directory */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white">
          <div className="px-5 py-4 border-b border-stone-200 bg-[#F7F5F0]/70 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-bold text-stone-950 font-outfit truncate">
                {selectedNeighborhood === 'ALL'
                  ? labels.allNeighborhoodsTitle
                  : selectedNeighborhood}
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">
                {labels.mapHint}
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-amber-700 tabular-nums whitespace-nowrap shrink-0">
              {String(visibleProjects.length).padStart(2, '0')} {labels.buildingUnit}
            </span>
          </div>

          <div className="divide-y divide-stone-200 max-h-[360px] lg:max-h-[400px] overflow-y-auto flex-1">
            {visibleProjects.map((proj, idx) => {
              const isSelected = activeProject?.id === proj.id;
              const hasRealPhoto = isCustomProjectPhoto(proj.featuredImage);

              return (
                <div
                  key={proj.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectProjectRow(proj)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectProjectRow(proj);
                    }
                  }}
                  className={`px-5 py-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-700 ${
                    isSelected
                      ? 'bg-[#F7F5F0]'
                      : 'bg-white hover:bg-[#F7F5F0]/55'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    {hasRealPhoto ? (
                      <div className="w-12 h-10 rounded-lg overflow-hidden border border-stone-200 shrink-0 mt-0.5 bg-stone-100">
                        <img
                          src={proj.featuredImage}
                          alt={proj.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums pt-0.5 shrink-0 ${
                          isSelected ? 'text-amber-700' : 'text-stone-400'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    )}

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-stone-500">
                        <span className="font-medium text-stone-700">
                          {shortNeighborhood(proj.neighborhood)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-700 font-medium">
                          {proj.status === 'completed' ? labels.completed : labels.ongoing}
                        </span>
                      </div>

                      <div className="text-sm font-bold text-stone-950 font-outfit leading-snug">
                        {proj.title}
                      </div>

                      <div className="flex items-start gap-1 text-xs text-stone-500 leading-snug">
                        <MapPin className="w-3 h-3 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="truncate">{proj.address}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${proj.lat},${proj.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title={labels.directions}
                      aria-label={`${proj.title} - ${labels.directions}`}
                      className="w-8 h-8 rounded-lg border border-stone-200 bg-white hover:bg-[#1A1C1E] hover:text-white hover:border-[#1A1C1E] text-stone-700 flex items-center justify-center transition-colors press-feedback"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={(e) => handleCopyAddress(e, proj)}
                      title={labels.copy}
                      aria-label={`${proj.title} - ${labels.copy}`}
                      className="w-8 h-8 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-600 flex items-center justify-center transition-colors cursor-pointer press-feedback"
                    >
                      {copiedId === proj.id ? (
                        <Check className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Archive Footer Link */}
          <div className="px-5 py-3.5 border-t border-stone-200 bg-[#F7F5F0]/50 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onViewAllProjects}
              className="text-xs font-semibold text-stone-900 hover:text-amber-700 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap press-feedback"
            >
              <span>{labels.archiveCta}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            <span className="text-[11px] font-mono text-stone-500 tabular-nums whitespace-nowrap">
              {neighborhoods.length} {language === 'tr' ? 'Mahalle' : language === 'ar' ? 'أحياء' : 'Districts'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
