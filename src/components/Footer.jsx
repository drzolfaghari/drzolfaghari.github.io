import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import { siteData } from '../data/siteData';
import { SocialIcon } from './SocialIcons';

export function Footer({ onSocialClick }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* هویت */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-md shadow-blue-600/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {siteData.profile.fullName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {siteData.profile.role} • {siteData.profile.englishTitle}
              </p>
            </div>
          </div>

          {/* آیکون‌های شبکه‌های اجتماعی */}
          <div className="flex items-center gap-2.5">
            {siteData.socials.map((social) => (
              <button
                key={social.id}
                type="button"
                onClick={() => onSocialClick(social)}
                aria-label={social.name}
                title={social.url ? social.name : `${social.name} (لینک به‌زودی)`}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
              </button>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="بازگشت به بالای صفحه"
              title="بازگشت به بالا"
              className="mr-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 sm:flex-row">
          <p>© تمامی حقوق برای {siteData.profile.fullName} محفوظ است.</p>
          <p>طراحی مدرن، سریع و آماده استقرار روی GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
