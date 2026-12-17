/**
 * لایه ارتباط با بک‌اند (آماده اتصال در فاز دوم)
 * ---------------------------------------------
 * وقتی بک‌اند آماده شد، تنها کافی است متغیر محیطی VITE_API_BASE_URL را تنظیم کنید
 * تا دریافت پروژه‌ها، اطلاعات درباره من و ارسال فرم تماس به سرور متصل شود.
 */

import { siteData } from '../data/siteData';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

/**
 * پاک‌سازی ساده ورودی‌ها در سمت کلاینت پیش از ارسال
 */
export function sanitizeText(value = '', maxLength = 1000) {
  return String(value)
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * اعتبارسنجی امن آدرس اینترنتی برای جلوگیری از پروتکل‌های ناامن (مانند javascript:)
 */
export function isSafeHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * دریافت لیست پروژه‌ها (فعلاً از داده‌های محلی، در آینده از بک‌اند)
 */
export async function fetchProjects() {
  if (!API_BASE_URL) {
    return siteData.projects;
  }

  const response = await fetch(`${API_BASE_URL}/api/projects`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error('خطا در دریافت لیست پروژه‌ها از سرور');
  }

  return response.json();
}

/**
 * ارسال پیام از فرم تماس (آماده اتصال به API بک‌اند)
 */
export async function submitContactMessage(payload) {
  const cleanPayload = {
    name: sanitizeText(payload.name, 120),
    email: sanitizeText(payload.email, 160),
    subject: sanitizeText(payload.subject, 200),
    message: sanitizeText(payload.message, 2000),
  };

  if (!API_BASE_URL) {
    // شبیه‌سازی کوتاه پاسخ در حالت صرفاً فرانت‌اند
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      mode: 'frontend-only',
      message:
        'فرم تماس آماده است و پس از اتصال به بک‌اند، پیام‌ها به‌صورت خودکار ثبت و ارسال خواهند شد.',
    };
  }

  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(cleanPayload),
  });

  if (!response.ok) {
    throw new Error('ارسال پیام با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
  }

  return response.json();
}
