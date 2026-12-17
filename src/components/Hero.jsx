import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, FolderGit2, Sparkles } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import { siteData } from '../data/siteData';
import { NeuralBackground } from './NeuralBackground';
import { SocialIcon } from './SocialIcons';

export function Hero({ isDark, onSocialClick }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white pt-24 pb-16 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900/80 sm:pt-28 sm:pb-24"
    >
      {/* پس‌زمینه شبکه عصبی و افکت نور ملایم آبی */}
      <NeuralBackground isDark={isDark} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-sky-400/15 to-cyan-300/10 blur-3xl dark:from-blue-600/20 dark:via-sky-500/15 dark:to-indigo-600/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ستون متن معرفی (سمت راست در چیدمان RTL) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="text-center lg:col-span-7 lg:text-right"
          >
            {/* نشانگر تخصصی */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-200/80 bg-white/90 px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm shadow-blue-600/10 backdrop-blur-md dark:border-sky-500/30 dark:bg-slate-900/80 dark:text-sky-300 sm:text-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75 dark:bg-sky-400" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-sky-400" />
              </span>
              <span>{siteData.profile.role}</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="font-sans text-xs tracking-wide opacity-85" dir="ltr">
                {siteData.profile.englishTitle}
              </span>
            </motion.div>

            {/* تیتر اصلی */}
            <h1 className="text-3xl leading-[1.35] font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem]">
              سلام، من{' '}
              <span className="bg-gradient-to-l from-blue-700 via-blue-600 to-sky-500 bg-clip-text text-transparent dark:from-sky-300 dark:via-blue-400 dark:to-cyan-300">
                {siteData.profile.fullName}
              </span>{' '}
              هستم
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0">
              {siteData.profile.heroSubtitle}
            </p>

            {/* تگ‌های حوزه‌های کلیدی هوش مصنوعی */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              {siteData.profile.heroHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300 sm:text-sm"
                >
                  <Cpu className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                  {item}
                </span>
              ))}
            </div>

            {/* دکمه‌های اقدام (CTA) */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-gradient-to-l from-blue-600 to-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/40 sm:text-base"
              >
                <FolderGit2 className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                <span>مشاهده پروژه‌های شخصی</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-bold text-slate-800 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-500/60 dark:hover:text-sky-400 sm:text-base"
              >
                <span>درباره من</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

            {/* آیکون‌های شبکه‌های اجتماعی */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                راه‌های ارتباطی:
              </span>
              <div className="flex items-center gap-2.5">
                {siteData.socials.map((social) => (
                  <motion.button
                    key={social.id}
                    type="button"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSocialClick(social)}
                    aria-label={social.name}
                    title={social.url ? social.name : `${social.name} (لینک به‌زودی اضافه می‌شود)`}
                    className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200/90 bg-white/90 text-slate-600 shadow-xs backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 ${social.accentClass}`}
                  >
                    <SocialIcon id={social.id} className="h-5 w-5" />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ستون تصویر پروفایل (سمت چپ در چیدمان RTL) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* هاله نورانی متحرک پشت تصویر */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.55, 0.8, 0.55] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-blue-600/25 via-sky-400/20 to-cyan-300/25 blur-2xl dark:from-blue-600/30 dark:via-sky-500/20 dark:to-indigo-500/25"
              />

              {/* قاب دکوراتیو پس‌زمینه */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2rem] border border-blue-200/70 bg-gradient-to-br from-blue-100/50 via-white/40 to-sky-100/60 dark:border-sky-500/20 dark:from-blue-950/60 dark:via-slate-900/50 dark:to-sky-950/40"
              />

              {/* کارت اصلی تصویر */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-2xl shadow-blue-950/12 dark:border-slate-800 dark:bg-slate-900 dark:shadow-blue-950/50">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profileImage}
                    alt={siteData.profile.fullName}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* نوار شیشه‌ای اطلاعات پایین تصویر */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/40 bg-white/85 px-4 py-3 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-950/80">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {siteData.profile.shortName}
                    </p>
                    <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                      {siteData.profile.role}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-sky-400/15 dark:text-sky-400">
                    <Sparkles className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
