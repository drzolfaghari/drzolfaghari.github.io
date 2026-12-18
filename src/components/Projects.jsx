import React, { useEffect, useMemo, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Eye,
  X,
  BrainCircuit,
  Tag,
  Layers,
} from 'lucide-react';
import { isSafeHttpUrl } from '../services/api';

export function Projects({ projects, onNotify }) {
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['همه', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'همه') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const handleExternalAction = (url, label) => {
    if (isSafeHttpUrl(url)) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onNotify(`لینک ${label} برای این پروژه هنوز اضافه نشده است.`);
    }
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white py-20 dark:bg-slate-950 sm:py-28"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* هدر بخش پروژه‌ها */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700 dark:border-sky-500/30 dark:bg-sky-950/50 dark:text-sky-300">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>نمونه‌کارها</span>
          </span>
          <h2 className="mt-4 text-2xl font-black text-slate-900 dark:text-white sm:text-4xl">
            پروژه‌های شخصی
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            منتخبی از پروژه‌های تخصصی طراحی و پیاده‌سازی‌شده در حوزه‌های هوش مصنوعی، یادگیری عمیق، پردازش صوت و پردازش زبان طبیعی.
          </p>
        </m.div>

        {/* فیلتر دسته‌بندی پروژه‌ها */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-l from-blue-600 to-sky-500 text-white shadow-md shadow-blue-600/25'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/60 dark:hover:text-sky-400'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* گرید کارت‌های پروژه */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <m.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm shadow-blue-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-sky-500/40 dark:hover:shadow-blue-950/50"
              >
                {/* بخش بصری بالای کارت */}
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${
                    project.gradient || 'from-blue-600 via-blue-500 to-sky-400'
                  }`}
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-slate-950/15"
                      />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center p-6">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_60%)]"
                      />
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                        <BrainCircuit className="h-8 w-8" />
                      </div>
                    </div>
                  )}

                  {/* برچسب دسته‌بندی */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-start gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-blue-700 shadow-xs dark:bg-slate-950/90 dark:text-sky-300">
                      <Tag className="h-3 w-3" />
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* بدنه کارت */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400">
                      {project.title}
                    </h3>
                  </div>

                  {/* فضای اختصاصی برای توضیح یک‌بندی (پاراگراف) پروژه */}
                  <div className="mt-4 flex-1 rounded-2xl border border-slate-100 bg-slate-50/85 p-4 dark:border-slate-800/90 dark:bg-slate-950/60">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-blue-600 dark:text-sky-400">
                      <Layers className="h-3.5 w-3.5" />
                      <span>توضیح پروژه</span>
                    </div>
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  {/* تگ‌های تکنولوژی */}
                  <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:bg-sky-950/60 dark:text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* دکمه‌های پایین کارت */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-sky-500 dark:hover:text-slate-950"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>مشاهده کامل</span>
                    </button>

                    {isSafeHttpUrl(project.demoUrl) && (
                      <button
                        type="button"
                        onClick={() => handleExternalAction(project.demoUrl, 'دموی آنلاین')}
                        aria-label={`دموی ${project.title}`}
                        title="مشاهده دمو"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </m.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* پنجره مودال مشاهده جزئیات کامل یک پروژه */}
      <AnimatePresence>
        {activeProject && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`relative overflow-hidden bg-gradient-to-l ${
                  activeProject.gradient || 'from-blue-600 to-sky-500'
                } text-white`}
              >
                {activeProject.image && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      width={800}
                      height={450}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/20"
                    />
                  </div>
                )}

                <div
                  className={`${
                    activeProject.image
                      ? 'absolute inset-x-0 bottom-0 flex items-end justify-between px-6 py-5'
                      : 'flex items-center justify-between px-6 py-5'
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold backdrop-blur-md">
                      {activeProject.category}
                    </span>
                    <h3 id="project-modal-title" className="mt-2 text-lg font-black sm:text-xl">
                      {activeProject.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="بستن"
                  className="absolute top-4 left-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-slate-950/45 text-white backdrop-blur-md transition-colors hover:bg-slate-950/70"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <h4 className="text-xs font-bold text-blue-600 dark:text-sky-400">
                  توضیحات پروژه
                </h4>
                <p className="mt-2.5 text-sm leading-8 text-slate-700 dark:text-slate-300 sm:text-base">
                  {activeProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="mb-2.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                    تکنولوژی‌ها و ابزارها
                  </h4>
                  <div className="flex flex-wrap gap-2" dir="ltr">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-sky-950/70 dark:text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {isSafeHttpUrl(activeProject.demoUrl) && (
                  <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleExternalAction(activeProject.demoUrl, 'دموی آنلاین')}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-l from-blue-600 to-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition-transform hover:-translate-y-0.5"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>مشاهده دمو</span>
                    </button>
                  </div>
                )}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
