'use client';

import { useState } from 'react';
import { X, Expand, Check } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/lib/data/portfolio';
import { MEDIA_ASSETS } from '@/lib/media';
import SafeImage from '@/components/SafeImage';
import { cn } from '@/lib/utils';

const CATEGORY_TEXT_COLORS: Record<PortfolioProject['category'], string> = {
  'الحفلات والضيافة': 'text-[#6D28D9]',
  'الافتتاحات': 'text-[#E11D48]',
  'المؤتمرات': 'text-[#2563EB]',
  'الجلسات الشعبية والخيام': 'text-[#D97706]',
  'التجهيزات والترفيه': 'text-[#059669]',
};

interface PortfolioGridProps {
  limit?: number;
  showFilters?: boolean;
}

export default function PortfolioGrid({
  limit,
  showFilters = true,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('الكل');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filtered = PORTFOLIO_PROJECTS.filter((project) =>
    activeCategory === 'الكل' ? true : project.category === activeCategory
  );

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      {showFilters && (
        <div
          role="tablist"
          aria-label="تصنيف نماذج الأعمال"
          className="mb-10 flex flex-wrap gap-2 rounded-2xl bg-[#F6F7FB] p-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150',
                  isSelected
                    ? 'bg-gradient-to-l from-[#6D28D9] to-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-[#0F1021]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => {
          const media = project.mediaKey ? MEDIA_ASSETS[project.mediaKey] : undefined;
          const catColor = CATEGORY_TEXT_COLORS[project.category];
          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-[0_10px_28px_-16px_rgba(15,16,33,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#6D28D9]/35"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1021] text-right focus-visible:outline-2 focus-visible:outline-[#6D28D9]"
                aria-label={`عرض تفاصيل: ${project.title}`}
              >
                {media && (
                  <SafeImage
                    src={media.src}
                    alt={media.alt}
                    fallbackTitle={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={cn(
                      'object-cover transition-transform duration-500 group-hover:scale-[1.04]',
                      media.objectPosition ?? 'object-center'
                    )}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1021]/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-[#0F1021] shadow-sm backdrop-blur-sm transition-colors group-hover:bg-[#6D28D9] group-hover:text-white">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className={catColor}>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.city}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#0F1021]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-right transition-colors hover:text-[#6D28D9]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>

                <p className="mt-auto border-t border-slate-100 pt-4 text-xs text-slate-500">
                  {project.scope}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Inspection Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1021]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white text-[#0F1021] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className={CATEGORY_TEXT_COLORS[selectedProject.category]}>
                  {selectedProject.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.city}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="إغلاق نافذة التفاصيل"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:border-[#6D28D9] hover:text-[#6D28D9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedProject.mediaKey && (
              <div className="relative aspect-[16/9] w-full bg-[#0F1021]">
                <SafeImage
                  src={MEDIA_ASSETS[selectedProject.mediaKey].src}
                  alt={MEDIA_ASSETS[selectedProject.mediaKey].alt}
                  fallbackTitle={selectedProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className={cn(
                    'object-cover',
                    MEDIA_ASSETS[selectedProject.mediaKey].objectPosition ??
                      'object-center'
                  )}
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <h3
                id="portfolio-modal-title"
                className="text-2xl font-extrabold text-[#0F1021]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-sm font-bold text-[#0F1021]">
                  تفاصيل التنفيذ الميداني
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#ECFDF5] text-[#059669]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
