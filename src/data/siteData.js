import projectVoiceImg from '../assets/project-voice.webp';
import projectMriImg from '../assets/project-mri.webp';
import projectSentimentImg from '../assets/project-sentiment.webp';

/**
 * تنظیمات و داده‌های مرکزی وب‌سایت شخصی مهندس علی اصغر ذوالفقاری
 * --------------------------------------------------------------
 * تمامی متن‌ها، لینک شبکه‌های اجتماعی و لیست پروژه‌ها در این فایل متمرکز شده‌اند
 * تا ویرایش آن‌ها ساده باشد و در مرحله بعد به راحتی از بک‌اند بارگذاری شوند.
 */

export const siteData = {
  profile: {
    fullName: 'مهندس علی اصغر ذوالفقاری',
    shortName: 'علی اصغر ذوالفقاری',
    englishTitle: 'AI Engineer',
    role: 'مهندس هوش مصنوعی',
    heroSubtitle:
      'طراحی و توسعه سیستم‌های هوشمند، مدل‌های یادگیری ماشین و راهکارهای نوین مبتنی بر هوش مصنوعی با تمرکز بر دقت، مقیاس‌پذیری و تجربه کاربری مدرن.',
    heroHighlights: [
      'یادگیری ماشین و یادگیری عمیق',
      'مدل‌های زبانی بزرگ (LLM)',
      'مهندسی داده و استقرار مدل',
    ],
  },

  /**
   * بخش «درباره من»
   */
  about: {
    sectionTitle: 'درباره من',
    sectionSubtitle: 'معرفی کوتاه، مسیر حرفه‌ای و حوزه‌های تخصصی',
    bio: `سلام، من علی‌اصغر ذوالفقاری هستم؛ فارغ‌التحصیل مهندسی کامپیوتر و مهندس هوش مصنوعی.

مسیر حرفه‌ای من از ترکیب دانش آکادمیک با حل مسائل واقعی دنیای فناوری شکل گرفته است. در طول سال‌های اخیر، به‌صورت ریموت و فریلنسری با تیم‌ها و کسب‌وکارهای مختلف همکاری داشته‌ام و پروژه‌های متنوعی در حوزه برنامه‌نویسی، یادگیری ماشین و توسعه راهکارهای هوشمند را از مرحله ایده تا اجرا پیش برده‌ام.

تمرکز اصلی من بر خلق راه‌حل‌های کاربردی، بهینه و مقیاس‌پذیر است؛ به‌طوری که فناوری در عمل ارزش‌آفرین باشد. همیشه مشتاق همکاری در پروژه‌های چالش‌برانگیز و ساخت محصولات نوآورانه هستم.`,
    emptyStateHint:
      'متن بخش «درباره من» به‌زودی تکمیل و در این قسمت نمایش داده خواهد شد.',
    infoCards: [
      { label: 'نام و نام خانوادگی', value: 'علی‌اصغر ذوالفقاری' },
      { label: 'تحصیلات', value: 'مهندسی کامپیوتر' },
      { label: 'عنوان تخصصی', value: 'مهندس هوش مصنوعی' },
      { label: 'نحوه همکاری', value: 'ریموت و فریلنسری' },
    ],
  },

  /**
   * راه‌های ارتباطی و شبکه‌های اجتماعی
   * هر زمان لینک‌های خود را آماده کردید، کافی است مقدار url را با آدرس کامل (https://...) پر کنید.
   */
  socials: [
    {
      id: 'instagram',
      name: 'اینستاگرام',
      englishName: 'Instagram',
      handle: '@dr.zolfaghari.original',
      url: 'https://www.instagram.com/dr.zolfaghari.original/',
      accentClass: 'hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-sky-400',
    },
    {
      id: 'linkedin',
      name: 'لینکدین',
      englishName: 'LinkedIn',
      handle: 'aliasghar-zolfaghari',
      url: 'https://www.linkedin.com/in/aliasghar-zolfaghari/',
      accentClass: 'hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-sky-400',
    },
    {
      id: 'github',
      name: 'گیت‌هاب',
      englishName: 'GitHub',
      handle: '@drzolfaghari',
      url: 'https://github.com/drzolfaghari',
      accentClass: 'hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-sky-400',
    },
    {
      id: 'telegram',
      name: 'تلگرام',
      englishName: 'Telegram',
      handle: '@ZolfaghariCode',
      url: 'https://t.me/ZolfaghariCode',
      accentClass: 'hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-sky-400',
    },
  ],

  /**
   * بخش پروژه‌های شخصی
   * هر پروژه دارای یک فیلد description برای نوشتن یک بند (پاراگراف) توضیح کامل است.
   * در مرحله اتصال به بک‌اند، این آرایه به صورت مستقیم از API دریافت خواهد شد.
   */
  projects: [
    {
      id: 'offline-windows-voice-assistant',
      title: 'دستیار صوتی هوشمند ویندوز (آفلاین)',
      category: 'پردازش صوت و هوش مصنوعی',
      status: 'تکمیل‌شده',
      description:
        'طراحی و توسعه یک دستیار صوتی فارسی‌زبان و کاملاً آفلاین برای سیستم‌عامل ویندوز با استفاده از پایتون. این ابزار قادر است بدون نیاز به اینترنت، دستورات صوتی کاربر را دریافت و تحلیل کرده و کارهایی مانند اجرای نرم‌افزارها، تایپ صوتی، کنترل سیستم و پخش فایل‌های رسانه‌ای را با سرعت بالا انجام دهد.',
      technologies: ['Python', 'Offline ASR', 'Voice Control', 'Windows'],
      demoUrl: '',
      image: projectVoiceImg,
      gradient: 'from-blue-700 via-blue-600 to-sky-500',
    },
    {
      id: 'mri-tumor-cancer-detection',
      title: 'تشخیص تومور و سرطان از روی تصاویر MRI',
      category: 'یادگیری عمیق و بینایی ماشین',
      status: 'تکمیل‌شده',
      description:
        'پیاده‌سازی یک سیستم هوشمند مبتنی بر یادگیری عمیق (Deep Learning) و پردازش تصویر جهت شناسایی و دسته‌بندی نواحی سرطانی در تصاویر پزشکی MRI. در این پروژه با استفاده از شبکه‌های عصبی کانولوشنال (CNN)، دقت تشخیص بهینه شده است تا به‌عنوان یک ابزار کمکی قابل اعتماد در اختیار متخصصان قرار گیرد.',
      technologies: ['Python', 'Deep Learning', 'CNN', 'Medical Imaging'],
      demoUrl: '',
      image: projectMriImg,
      gradient: 'from-slate-900 via-blue-800 to-sky-600',
    },
    {
      id: 'persian-sentiment-analysis',
      title: 'سیستم هوشمند تحلیل احساسات و دسته‌بندی نظرات کاربران',
      category: 'پردازش زبان طبیعی',
      status: 'تکمیل‌شده',
      description:
        'توسعه یک مدل پردازش زبان طبیعی (NLP) برای تحلیل خودکار دیدگاه‌های فارسی کاربران در وب‌سایت‌ها و فروشگاه‌های اینترنتی. این پروژه متن‌ها را از نظر مثبت، منفی یا خنثی بودن دسته‌بندی می‌کند و به کسب‌وکارها کمک می‌کند تا بازخورد مشتریان را در مقیاس بالا و در لحظه ارزیابی کنند.',
      technologies: ['Python', 'NLP', 'Sentiment Analysis', 'Machine Learning'],
      demoUrl: '',
      image: projectSentimentImg,
      gradient: 'from-indigo-700 via-blue-600 to-cyan-500',
    },
  ],

  navigation: [
    { id: 'home', label: 'خانه' },
    { id: 'about', label: 'درباره من' },
    { id: 'projects', label: 'پروژه‌ها' },
    { id: 'contact', label: 'ارتباط با من' },
  ],
};
