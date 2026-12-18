import React from 'react';
import { m } from 'framer-motion';
import { User, FileText, BadgeCheck } from 'lucide-react';
import profileImage from '../assets/profile.webp';
import { siteData } from '../data/siteData';

export function About() {
  const { sectionTitle, sectionSubtitle, bio, emptyStateHint, infoCards } = siteData.about;
  const bioParagraphs = bio
    ? bio
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-50/70 py-20 dark:bg-slate-900/40 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* عنوان بخش */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700 dark:border-sky-500/30 dark:bg-sky-950/50 dark:text-sky-300">
            <User className="h-3.5 w-3.5" />
            <span>آشنایی بیشتر</span>
          </span>
          <h2 className="mt-4 text-2xl font-black text-slate-900 dark:text-white sm:text-4xl">
            {sectionTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            {sectionSubtitle}
          </p>
        </m.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* باکس اصلی متن «درباره من» */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-950/80 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-sky-500/15 dark:text-sky-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      بیوگرافی و معرفی
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {siteData.profile.fullName}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950/60 dark:text-sky-400">
                  {bioParagraphs.length > 0 ? 'مهندس هوش مصنوعی' : 'آماده تکمیل'}
                </span>
              </div>

              {bioParagraphs.length > 0 ? (
                <div className="space-y-4 text-base leading-8 text-slate-700 dark:text-slate-300">
                  {bioParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[210px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200/80 bg-blue-50/35 px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-xs dark:bg-slate-800 dark:text-sky-400">
                    <FileText className="h-6 w-6" />
                  </div>
                  <p className="max-w-md text-sm font-semibold leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                    {emptyStateHint}
                  </p>
                  <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                    فضای اختصاصی برای درج متن معرفی شخصی
                  </p>
                </div>
              )}
            </div>
          </m.div>

          {/* کارت اطلاعات خلاصه و هویت تخصصی */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-950/80 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-6 flex items-center gap-4">
                <img
                  src={profileImage}
                  alt={siteData.profile.fullName}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-2xl border-2 border-blue-100 object-cover object-top shadow-sm dark:border-sky-500/30"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {siteData.profile.fullName}
                    </h3>
                    <BadgeCheck className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  </div>
                  <p className="mt-1 text-xs font-medium text-blue-600 dark:text-sky-400">
                    {siteData.profile.role} • {siteData.profile.englishTitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {infoCards.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3.5 transition-colors hover:border-blue-200 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-sky-500/30"
                  >
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 sm:text-sm">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
