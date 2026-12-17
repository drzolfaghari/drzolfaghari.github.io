import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, ArrowUpLeft, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';
import { siteData } from '../data/siteData';
import { SocialIcon } from './SocialIcons';
import { submitContactMessage } from '../services/api';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ onSocialClick }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        message: 'لطفاً نام، ایمیل و متن پیام را کامل وارد کنید.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus({
        type: 'error',
        message: 'لطفاً یک آدرس ایمیل معتبر وارد کنید.',
      });
      return;
    }

    try {
      setStatus({ type: 'loading', message: '' });
      const result = await submitContactMessage(form);
      setStatus({
        type: 'success',
        message: result.message || 'پیام شما با موفقیت ثبت شد.',
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: 'error',
        message: err?.message || 'خطایی در ارسال پیام رخ داد.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-50/80 py-20 dark:bg-slate-900/50 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* عنوان بخش */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700 dark:border-sky-500/30 dark:bg-sky-950/50 dark:text-sky-300">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>تماس و شبکه‌های اجتماعی</span>
          </span>
          <h2 className="mt-4 text-2xl font-black text-slate-900 dark:text-white sm:text-4xl">
            راه‌های ارتباطی
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            برای همکاری در پروژه‌های هوش مصنوعی، مشاوره فنی یا گفتگو می‌توانید از طریق شبکه‌های اجتماعی یا فرم زیر در ارتباط باشید.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* کارت‌های شبکه‌های اجتماعی */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {siteData.socials.map((social) => (
                <motion.button
                  key={social.id}
                  type="button"
                  whileHover={{ x: -4 }}
                  onClick={() => onSocialClick(social)}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-right shadow-xs transition-all duration-200 hover:border-blue-400 hover:shadow-md hover:shadow-blue-600/10 dark:border-slate-800 dark:bg-slate-950/80 dark:hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-sky-500 group-hover:text-white dark:bg-sky-500/15 dark:text-sky-400">
                      <SocialIcon id={social.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white">
                        {social.name}
                      </p>
                      <p
                        className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400"
                        dir={social.url ? 'ltr' : 'rtl'}
                      >
                        {social.url ? social.handle || social.englishName : `${social.englishName} • لینک به‌زودی`}
                      </p>
                    </div>
                  </div>
                  <ArrowUpLeft className="h-5 w-5 text-slate-400 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-sky-400" />
                </motion.button>
              ))}
            </div>

            <div className="rounded-2xl border border-blue-200/70 bg-gradient-to-l from-blue-50 to-sky-50/70 p-5 dark:border-sky-500/20 dark:from-blue-950/40 dark:to-slate-900">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-sky-400" />
                <p className="text-xs leading-6 text-slate-600 dark:text-slate-300">
                  معماری فرم تماس و سرویس داده‌ها به‌صورت امن و ماژولار طراحی شده است تا در مرحله بعد بدون تغییر ظاهر سایت به بک‌اند متصل شود.
                </p>
              </div>
            </div>
          </motion.div>

          {/* فرم ارسال پیام (آماده اتصال به بک‌اند) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-950/80 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              ارسال پیام مستقیم
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              پیام خود را بنویسید؛ این فرم آماده اتصال به API بک‌اند است.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="مثلاً: محمد رضایی"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    ایمیل
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    required
                    maxLength={160}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  موضوع پیام (اختیاری)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={200}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="پیشنهاد همکاری / پروژه هوش مصنوعی"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  متن پیام
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="پیام خود را اینجا بنویسید..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm leading-7 text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400"
                />
              </div>

              {status.type === 'error' && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-blue-600 to-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/35 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{status.type === 'loading' ? 'در حال ارسال...' : 'ارسال پیام'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
