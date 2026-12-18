import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig, LazyMotion, domAnimation, AnimatePresence, m } from 'framer-motion';
import { Info } from 'lucide-react';
import { siteData } from './data/siteData';
import { fetchProjects, isSafeHttpUrl } from './services/api';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [projects, setProjects] = useState(siteData.projects);
  const [toast, setToast] = useState(null);

  // همگام‌سازی کلاس تم با تگ html و ذخیره انتخاب کاربر
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [isDark]);

  // بارگذاری پروژه‌ها از لایه سرویس (در آینده از بک‌اند)
  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // در صورت خطای شبکه، داده‌های پیش‌فرض نمایش داده می‌شوند
      });
    return () => {
      active = false;
    };
  }, []);

  // تشخیص بخش فعال صفحه هنگام اسکرول برای هایلایت در هدر
  useEffect(() => {
    const ids = siteData.navigation.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSocialClick = useCallback(
    (social) => {
      if (isSafeHttpUrl(social.url)) {
        window.open(social.url, '_blank', 'noopener,noreferrer');
      } else {
        showToast(`لینک ${social.name} به‌زودی توسط مهندس ذوالفقاری اضافه خواهد شد.`);
      }
    },
    [showToast]
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
          <Header
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            activeSection={activeSection}
            onSocialClick={handleSocialClick}
          />

          <main>
            <Hero isDark={isDark} onSocialClick={handleSocialClick} />
            <About />
            <Projects projects={projects} onNotify={showToast} />
            <Contact onSocialClick={handleSocialClick} />
          </main>

          <Footer onSocialClick={handleSocialClick} />

          {/* اعلان شناور (Toast) برای لینک‌هایی که هنوز ثبت نشده‌اند */}
          <AnimatePresence>
            {toast && (
              <m.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.95 }}
                className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-2xl border border-blue-200/80 bg-white/95 px-4 py-3.5 text-xs font-semibold text-slate-800 shadow-xl shadow-blue-950/15 backdrop-blur-md dark:border-sky-500/30 dark:bg-slate-900/95 dark:text-slate-100 sm:text-sm"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-sky-500/15 dark:text-sky-400">
                  <Info className="h-4 w-4" />
                </div>
                <span>{toast}</span>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
