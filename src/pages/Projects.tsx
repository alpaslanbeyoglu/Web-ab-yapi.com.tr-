import React, { useMemo, useState } from 'react';
import { Project } from '../types';
import { Reveal } from '../components/ScrollReveal';
import { isCustomProjectPhoto } from '../components/FatihNeighborhoodShowcase';
import {
  MapPin,
  Navigation,
  ExternalLink,
  Search,
  Copy,
  Check,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  whatsappNumber: string;
  setActiveTab?: (tab: string) => void;
}

function shortNeighborhood(name: string): string {
  return name.replace(/\s*Mah\.?$/i, '').trim();
}

export const Projects: React.FC<ProjectsProps> = ({
  projects,
  setActiveTab,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [neighborhoodFilter, setNeighborhoodFilter] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const hasOngoing = useMemo(() => projects.some((p) => p.status === 'ongoing'), [projects]);

  const neighborhoodCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of projects) {
      const key = p.neighborhood || p.district;
      map.set(key, (map.get(key) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return projects.filter((p) => {
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesNeighborhood =
        neighborhoodFilter === 'Tümü' || (p.neighborhood || p.district) === neighborhoodFilter;
      const matchesSearch =
        q === '' ||
        p.title.toLocaleLowerCase('tr-TR').includes(q) ||
        p.address.toLocaleLowerCase('tr-TR').includes(q) ||
        (p.neighborhood && p.neighborhood.toLocaleLowerCase('tr-TR').includes(q));

      return matchesStatus && matchesNeighborhood && matchesSearch;
    });
  }, [projects, statusFilter, neighborhoodFilter, searchQuery]);

  // Separate projects that have real uploaded photography vs. architectural dossier entries
  const photoFeaturedProjects = useMemo(
    () => filteredProjects.filter((p) => isCustomProjectPhoto(p.featuredImage)),
    [filteredProjects]
  );

  // Group archive projects by neighborhood for clear scannability
  const groupedArchive = useMemo(() => {
    const archiveItems = filteredProjects.filter((p) => !isCustomProjectPhoto(p.featuredImage));
    const groups = new Map<string, Project[]>();
    for (const p of archiveItems) {
      const key = p.neighborhood || p.district;
      const list = groups.get(key) || [];
      list.push(p);
      groups.set(key, list);
    }
    return Array.from(groups.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [filteredProjects]);

  const handleCopy = (proj: Project) => {
    navigator.clipboard.writeText(proj.address);
    setCopiedId(proj.id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      {/* Architectural Archive Header */}
      <div className="bg-[#1A1C1E] text-stone-100 p-8 md:p-12 rounded-2xl border border-stone-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-medium text-amber-500">
            Fatih Suriçi · 1965’ten Bugüne 60+ Yıllık Yapı Birikimi
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            Fatih Referans Yapı Arşivi
          </h1>
          <p className="text-stone-300 text-xs md:text-sm leading-relaxed">
            1965’ten beri 120’den fazla ev ve iş yerini hızlı ve zamanında teslim ettik. Söz verdiğimiz gibi. Fatih’in köklü mahallelerindeki kayıtlı yapılarımızın mahalle bazlı arşivi ve coğrafi konumları.
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-stone-800 border-t lg:border-t-0 lg:border-l border-stone-800 pt-4 lg:pt-0 lg:pl-6 shrink-0">
          <div className="pr-4 sm:pr-5">
            <div className="text-lg sm:text-xl font-bold font-outfit text-white tabular-nums">
              120+
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">Konut ve İş Yeri</div>
          </div>
          <div className="px-4 sm:px-5">
            <div className="text-lg sm:text-xl font-bold font-outfit text-amber-400 tabular-nums">
              {neighborhoodCounts.length} Mahalle
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">Fatih Suriçi</div>
          </div>
          <div className="pl-4 sm:pl-5">
            <div className="text-lg sm:text-xl font-bold font-outfit text-white tabular-nums">
              60+ Yıl
            </div>
            <div className="text-[11px] text-stone-400 mt-0.5">1965’ten Beri</div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 md:p-5 rounded-2xl border border-stone-200 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Neighborhood Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => setNeighborhoodFilter('Tümü')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 press-feedback ${
                neighborhoodFilter === 'Tümü'
                  ? 'bg-[#1A1C1E] text-white'
                  : 'bg-[#F7F5F0] text-stone-700 hover:bg-stone-200 hover:text-stone-950'
              }`}
            >
              Tümü ({projects.length})
            </button>

            {neighborhoodCounts.map(([nh, count]) => {
              const isActive = neighborhoodFilter === nh;
              return (
                <button
                  key={nh}
                  type="button"
                  onClick={() => setNeighborhoodFilter(nh)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 press-feedback ${
                    isActive
                      ? 'bg-[#1A1C1E] text-white'
                      : 'bg-[#F7F5F0] text-stone-700 hover:bg-stone-200 hover:text-stone-950'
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

          {/* Search Input & Optional Status Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            {hasOngoing && (
              <div className="flex items-center gap-1 bg-[#F7F5F0] p-1 rounded-lg text-xs font-medium shrink-0">
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === 'all'
                      ? 'bg-[#1A1C1E] text-white font-semibold'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  Tümü
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('completed')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === 'completed'
                      ? 'bg-amber-700 text-white font-semibold'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  Tamamlanan
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter('ongoing')}
                  className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === 'ongoing'
                      ? 'bg-amber-600 text-white font-semibold'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  Devam Eden
                </button>
              </div>
            )}

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Sokak veya mahalle ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#F7F5F0] border border-stone-300 rounded-lg text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-amber-700 font-medium"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
          <p className="text-sm text-stone-600 font-medium">
            Arama kriterlerinize uygun kayıtlı yapı bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setNeighborhoodFilter('Tümü');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-amber-700 hover:text-amber-600 cursor-pointer"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* 1. Real Uploaded Photography Showcase (Automatically appears when real photos exist) */}
          {photoFeaturedProjects.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-end justify-between border-b border-stone-200 pb-3">
                <div>
                  <span className="text-xs font-medium text-amber-700">Fotoğraflı Referanslar</span>
                  <h2 className="text-xl font-bold text-stone-950 font-outfit tracking-tight">
                    Görsel Vitrin Yapılarımız
                  </h2>
                </div>
                <span className="text-xs font-mono text-stone-500 tabular-nums">
                  {String(photoFeaturedProjects.length).padStart(2, '0')} Yapı
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photoFeaturedProjects.map((project, idx) => (
                  <Reveal key={project.id} delay={(idx % 3) * 80} duration={560} yOffset={24}>
                    <article className="h-full bg-white rounded-2xl border border-stone-200 hover:border-stone-400 overflow-hidden flex flex-col justify-between group">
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
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                            <span className="font-medium text-stone-700">{project.neighborhood}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 font-semibold">
                              {project.status === 'completed' ? 'Teslim Edildi' : 'Devam Eden Şantiye'}
                            </span>
                          </div>
                          <h3 className="font-bold text-stone-950 text-lg font-outfit leading-snug">
                            {project.title}
                          </h3>
                          <div className="flex items-start gap-2 text-xs text-stone-600">
                            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{project.address}</span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${project.lat},${project.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#1A1C1E] hover:bg-amber-700 text-white font-semibold py-2 px-3.5 rounded-lg text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap press-feedback"
                          >
                            <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Yol Tarifi</span>
                            <ExternalLink className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
                          </a>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopy(project)}
                              className="bg-[#F7F5F0] hover:bg-stone-200 text-stone-800 font-medium py-2 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap press-feedback"
                            >
                              {copiedId === project.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                                  <span className="text-amber-800">Kopyalandı</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
                                  <span>Kopyala</span>
                                </>
                              )}
                            </button>

                            {setActiveTab && (
                              <button
                                type="button"
                                onClick={() => setActiveTab('map')}
                                title="Haritada Gör"
                                aria-label={`${project.title} haritada gör`}
                                className="bg-[#F7F5F0] hover:bg-[#1A1C1E] hover:text-white text-stone-700 p-2 rounded-lg transition-colors cursor-pointer press-feedback"
                              >
                                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* 2. Neighborhood-Grouped Typographic Architectural Dossier Archive */}
          {groupedArchive.map(([neighborhoodName, groupProjects]) => (
            <section
              key={neighborhoodName}
              aria-label={neighborhoodName}
              className="space-y-4"
            >
              <div className="flex items-end justify-between gap-4 border-b border-stone-200 pb-3">
                <div className="space-y-0.5">
                  <span className="text-xs font-medium text-amber-700">
                    Fatih · Referans Yapı Bölgesi
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold text-stone-950 font-outfit tracking-tight">
                    {neighborhoodName}
                  </h2>
                </div>

                <span className="text-xs font-mono font-semibold text-stone-500 tabular-nums whitespace-nowrap shrink-0">
                  {String(groupProjects.length).padStart(2, '0')} Kayıtlı Yapı
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupProjects.map((project, idx) => (
                  <Reveal key={project.id} delay={(idx % 3) * 60} duration={500} yOffset={20}>
                    <article className="h-full bg-white rounded-2xl border border-stone-200 hover:border-stone-400 p-5 flex flex-col justify-between gap-4 transition-colors group">
                      <div className="space-y-2.5">
                        {/* Architectural Index + Unboxed Status + Coordinates */}
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-semibold text-amber-700 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-stone-300" aria-hidden="true">·</span>
                            <span className="font-medium text-stone-600">
                              {project.status === 'completed' ? 'Teslim Edildi' : 'Devam Ediyor'}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-stone-400 tabular-nums">
                            {project.lat.toFixed(4)}, {project.lng.toFixed(4)}
                          </span>
                        </div>

                        {/* Building Street & Number */}
                        <h3 className="text-lg font-bold text-stone-950 font-outfit leading-snug group-hover:text-amber-800 transition-colors">
                          {project.title}
                        </h3>

                        {/* Exact Full Address */}
                        <div className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed">
                          <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{project.address}</span>
                        </div>

                        {/* Specific Project Note / Feature */}
                        {project.features && project.features.length > 0 && (
                          <div className="text-[11px] text-stone-500 pt-0.5">
                            {project.features.slice(0, 2).join(' · ')}
                          </div>
                        )}
                      </div>

                      {/* Clean Action Row */}
                      <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between gap-2">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${project.lat},${project.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#1A1C1E] hover:bg-amber-700 text-white font-semibold py-2 px-3.5 rounded-lg text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 press-feedback"
                        >
                          <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Yol Tarifi Al</span>
                          <ExternalLink className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                        </a>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(project)}
                            className="bg-[#F7F5F0] hover:bg-stone-200 text-stone-800 font-medium py-2 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap press-feedback"
                          >
                            {copiedId === project.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                                <span className="text-amber-800">Kopyalandı</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />
                                <span>Kopyala</span>
                              </>
                            )}
                          </button>

                          {setActiveTab && (
                            <button
                              type="button"
                              onClick={() => setActiveTab('map')}
                              title="Haritada Gör"
                              aria-label={`${project.title} haritada gör`}
                              className="bg-[#F7F5F0] hover:bg-[#1A1C1E] hover:text-white text-stone-700 p-2 rounded-lg transition-colors cursor-pointer press-feedback"
                            >
                              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Structural Engineering & Construction Standards Bridge */}
      <Reveal duration={600} yOffset={24}>
        <section
          aria-labelledby="projects-engineering-bridge"
          className="bg-[#1A1C1E] text-stone-100 rounded-2xl border border-stone-800 p-7 md:p-9 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-500">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Projelerimizde Uygulanan Mühendislik Standartları</span>
              </div>
              <h2
                id="projects-engineering-bridge"
                className="text-xl md:text-2xl font-bold font-outfit text-white tracking-tight"
              >
                Bu Yapılarda Hangi Temel, Kaba ve İnce İnşaat Teknikleri Kullanıldı?
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Bitişik nizam parsel koşullarına göre kuyu temel veya fore kazık iksa ile başlayan yapılarımız; çift kat bohçalama su yalıtımı, C30/C35+ hazır beton, kirişli plak döşeme ve akustik şap detaylarıyla inşa edilmektedir.
              </p>
            </div>

            {setActiveTab && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('techniques');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 press-feedback"
              >
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>İnşaat Teknikleri &amp; Sözlüğü İncele</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-stone-800 text-xs">
            <div className="space-y-1">
              <div className="font-mono text-amber-500 font-semibold tabular-nums">01 · Zemin ve İksa</div>
              <div className="font-semibold text-white">Kuyu Temel &amp; Fore Kazık</div>
              <p className="text-stone-400 leading-relaxed">
                Komşu binaları sarsmadan emniyete alan geoteknik onaylı iksa sistemleri.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-amber-500 font-semibold tabular-nums">02 · Taşıyıcı Sistem</div>
              <div className="font-semibold text-white">Radye Temel &amp; C30/C35+</div>
              <p className="text-stone-400 leading-relaxed">
                B420C nervürlü demir, 135° sık etriye ve Yapı Denetim şahit numuneli beton.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-amber-500 font-semibold tabular-nums">03 · Kaba Yapı ve Duvar</div>
              <div className="font-semibold text-white">Kirişli Plak &amp; Gazbeton</div>
              <p className="text-stone-400 leading-relaxed">
                TBDY 2018 rijit çerçeve döşeme, hafif duvar ve kürlenmiş betonarme karkas.
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-mono text-amber-500 font-semibold tabular-nums">04 · İnce İşler ve Yalıtım</div>
              <div className="font-semibold text-white">Bohçalama, Şap &amp; İskan</div>
              <p className="text-stone-400 leading-relaxed">
                Çift kat temel membranı, banyo pah bandı, akustik şilteli şap ve iskan teslimi.
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
};
