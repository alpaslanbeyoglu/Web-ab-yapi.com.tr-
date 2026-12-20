import React, { useState, useEffect, useMemo } from 'react';
import { Project } from '../types';
import { IstanbulMap } from '../components/IstanbulMap';
import { MapPin, Navigation, Building2, Calendar, ArrowRight, List, Map as MapIcon } from 'lucide-react';

interface MapViewProps {
  projects: Project[];
  setSelectedProject: (project: Project | null) => void;
  setActiveTab: (tab: string) => void;
  initialNeighborhood?: string;
}

export const MapView: React.FC<MapViewProps> = ({
  projects,
  setSelectedProject,
  setActiveTab,
  initialNeighborhood = 'Tümü',
}) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Tümü');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>(initialNeighborhood);
  const [viewMode, setViewMode] = useState<'both' | 'map' | 'list'>('both');

  useEffect(() => {
    setSelectedNeighborhood(initialNeighborhood || 'Tümü');
  }, [initialNeighborhood]);

  const districts = useMemo(
    () => ['Tümü', ...Array.from(new Set(projects.map((p) => p.district)))],
    [projects]
  );

  const neighborhoods = useMemo(() => {
    const scoped =
      selectedDistrict === 'Tümü'
        ? projects
        : projects.filter((p) => p.district === selectedDistrict);
    return ['Tümü', ...Array.from(new Set(scoped.map((p) => p.neighborhood).filter(Boolean)))];
  }, [projects, selectedDistrict]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesDistrict = selectedDistrict === 'Tümü' || p.district === selectedDistrict;
      const matchesNeighborhood =
        selectedNeighborhood === 'Tümü' || p.neighborhood === selectedNeighborhood;
      return matchesDistrict && matchesNeighborhood;
    });
  }, [projects, selectedDistrict, selectedNeighborhood]);

  const handleSelect = (project: Project) => {
    setSelectedProject(project);
    setActiveTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 space-y-6 md:space-y-8">
      {/* Page Title Header */}
      <div className="bg-[#1A1C1E] text-stone-100 p-6 sm:p-8 md:p-12 rounded-2xl border border-stone-800 space-y-3">
        <div className="text-xs font-medium text-amber-500">
          Fatih Suriçi Proje & Şantiye Veritabanı
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
          Tamamlanan ve Devam Eden Projelerimiz Haritada
        </h1>
        <p className="text-stone-300 text-sm md:text-base max-w-2xl leading-relaxed">
          AB Yapı&apos;nın Fatih tarihi Suriçi bölgesinde inşa ettiği ve teslim ettiği depreme dayanıklı modern konut yapılarını mahalle seçerek veya etkileşimli harita üzerinde keşfedin.
        </p>
      </div>

      {/* District + Neighborhood Selector Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Mahalle Seç Dropdown (Mobile-first) */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <label
              htmlFor="map-neighborhood-select"
              className="text-xs font-bold text-stone-700 inline-flex items-center gap-1.5 shrink-0"
            >
              <MapPin className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>Mahalle Seç:</span>
            </label>
            <select
              id="map-neighborhood-select"
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="min-h-[42px] px-3 py-2 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-xs font-semibold focus:outline-2 focus:outline-amber-600 cursor-pointer"
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>
                  {n === 'Tümü' ? `Tüm Mahalleler (${projects.length})` : n}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle: Harita + Liste / Harita / Liste */}
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'both'
                  ? 'bg-[#1A1C1E] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              Harita &amp; Liste
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#1A1C1E] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Harita</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#1A1C1E] text-white'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Liste ({filteredProjects.length})</span>
            </button>
          </div>
        </div>

        {/* District & Quick Neighborhood Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-semibold text-stone-500 shrink-0 mr-1 inline-flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
            <span>İlçe:</span>
          </span>
          {districts.map((d) => (
            <button
              key={d}
              onClick={() => {
                setSelectedDistrict(d);
                setSelectedNeighborhood('Tümü');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                selectedDistrict === d
                  ? 'bg-teal-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map Component */}
      {(viewMode === 'both' || viewMode === 'map') && (
        <IstanbulMap
          projects={projects}
          onSelectProject={handleSelect}
          selectedDistrict={selectedDistrict}
          selectedNeighborhood={selectedNeighborhood}
        />
      )}

      {/* Filterable Project List View */}
      {(viewMode === 'both' || viewMode === 'list') && (
        <section className="space-y-4" aria-label="Proje Listesi">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h2 className="text-lg sm:text-xl font-bold text-stone-950 font-outfit">
              {selectedNeighborhood === 'Tümü'
                ? `Tüm Projelerimiz (${filteredProjects.length})`
                : `${selectedNeighborhood} Projeleri (${filteredProjects.length})`}
            </h2>
            {selectedNeighborhood !== 'Tümü' && (
              <button
                onClick={() => setSelectedNeighborhood('Tümü')}
                className="text-xs font-semibold text-teal-800 hover:text-teal-700 cursor-pointer"
              >
                Filtreyi Temizle
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-stone-400 transition-colors"
              >
                <div className="flex items-start gap-3.5 p-4">
                  <img
                    src={project.featuredImage}
                    alt={project.title}
                    loading="lazy"
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-200 bg-stone-100"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="text-[11px] font-semibold text-teal-800 block truncate">
                      {project.neighborhood}
                    </span>
                    <h3 className="text-sm font-bold text-stone-950 font-outfit leading-snug">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500 pt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-amber-600" aria-hidden="true" />
                        <span>
                          {project.deliveryDate
                            ? project.deliveryDate.slice(0, 4)
                            : project.status === 'completed'
                            ? 'Teslim Edildi'
                            : 'Devam Ediyor'}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-teal-700" aria-hidden="true" />
                        <span>
                          {project.totalUnits ? `${project.totalUnits} Daire` : project.type}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <button
                    onClick={() => handleSelect(project)}
                    className="w-full min-h-[42px] bg-[#1A1C1E] hover:bg-amber-600 text-white text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Detay</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
