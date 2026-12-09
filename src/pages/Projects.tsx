import React, { useState } from 'react';
import { Project } from '../types';
import { Reveal } from '../components/ScrollReveal';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Search,
  Copy,
  Check,
} from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  whatsappNumber: string;
  setActiveTab?: (tab: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  projects,
  setActiveTab,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const districts = ['Tümü', ...Array.from(new Set(projects.map((p) => p.district)))];

  const filteredProjects = projects.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesDistrict = districtFilter === 'Tümü' || p.district === districtFilter;
    const matchesSearch =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.neighborhood && p.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesStatus && matchesDistrict && matchesSearch;
  });

  const handleCopy = (proj: Project) => {
    navigator.clipboard.writeText(proj.address);
    setCopiedId(proj.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openGoogleMaps = (proj: Project) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${proj.lat},${proj.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
      {/* Architectural Header */}
      <div className="bg-[#111315] text-stone-100 p-8 md:p-12 rounded-2xl border border-stone-800">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-medium text-amber-500">
            Fatih Suriçi · Tamamlanan ve Devam Eden Yapılar
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            AB Yapı Proje & Lokasyon Rehberi
          </h1>
          <p className="text-stone-300 text-xs md:text-sm leading-relaxed">
            Fatih bölgesinde inşa ettiğimiz ve teslim ettiğimiz yapılarımızın kesin sokak adresleri ve coğrafi koordinatları.
          </p>
        </div>
      </div>

      {/* Filter & District Controls */}
      <div className="bg-white p-4 md:p-5 rounded-2xl border border-stone-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented Status Filter */}
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs font-medium">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === 'all'
                  ? 'bg-stone-950 text-white font-semibold'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              Tümü ({projects.length})
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === 'completed'
                  ? 'bg-teal-800 text-white font-semibold'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              Tamamlanan ({projects.filter((p) => p.status === 'completed').length})
            </button>
            <button
              onClick={() => setStatusFilter('ongoing')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === 'ongoing'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              Devam Eden ({projects.filter((p) => p.status === 'ongoing').length})
            </button>
          </div>

          {districts.length > 2 && (
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              aria-label="İlçe Filtrele"
              className="bg-[#FAF9F6] border border-stone-300 rounded-lg px-3 py-2 text-xs font-medium text-stone-800 focus:outline-hidden focus:border-teal-800"
            >
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          )}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" aria-hidden="true" />
          <input
            type="text"
            placeholder="Sokak veya mahalle ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#FAF9F6] border border-stone-300 rounded-lg text-xs text-stone-900 focus:outline-hidden focus:border-teal-800 font-medium"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center text-sm text-stone-500">
          Arama kriterlerinize uygun proje bulunamadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 90} duration={580} yOffset={28}>
              <article
                className="h-full bg-white rounded-2xl border border-stone-200 hover:border-stone-400 overflow-hidden flex flex-col justify-between group press-feedback"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-stone-100 border-b border-stone-200">
                  <img
                    src={project.featuredImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover card-image-zoom"
                  />
                </div>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                    <span className="font-medium text-stone-700">{project.district}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.neighborhood}</span>
                    <span aria-hidden="true">·</span>
                    <span className={project.status === 'completed' ? 'text-teal-800 font-semibold' : 'text-amber-700 font-semibold'}>
                      {project.status === 'completed' ? 'Teslim Edildi' : 'Devam Eden Şantiye'}
                    </span>
                  </div>

                  <h2 className="font-bold text-stone-950 text-lg font-outfit leading-snug">
                    {project.title}
                  </h2>

                  <div className="pt-1 text-xs text-stone-600 space-y-1">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{project.address}</span>
                    </div>
                    <div className="text-[11px] text-stone-400 font-mono tabular-nums pl-5.5">
                      {project.lat.toFixed(5)}, {project.lng.toFixed(5)}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-3 border-t border-stone-100">
                  <button
                    onClick={() => openGoogleMaps(project)}
                    className="w-full bg-stone-950 hover:bg-teal-900 text-white font-semibold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 cursor-pointer press-feedback"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Google Haritalar&apos;da Yol Tarifi Al</span>
                    <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(project)}
                      className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-800 font-medium py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer press-feedback"
                    >
                      {copiedId === project.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-800">Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                          <span>Adresi Kopyala</span>
                        </>
                      )}
                    </button>

                    {setActiveTab && (
                      <button
                        onClick={() => setActiveTab('map')}
                        className="bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-800 font-medium py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1 cursor-pointer press-feedback"
                      >
                        <MapPin className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                        <span>Haritada Gör</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
};
