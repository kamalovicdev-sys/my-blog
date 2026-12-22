import { VERCEL_PROJECT } from './site';

const API_URL = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate';
// Vercel'ning bepul tarifida statistika faqat oxirgi bir oy uchun so'raladi
const PERIOD_DAYS = 30;

// Eng ko'p o'qilgan postlarning sluglari. "Others" qatori va post bo'lmagan manzillar tashlab ketiladi
export function rankSlugs(rows: { requestPath?: string; visitors?: number }[]) {
  const visitors = new Map<string, number>();
  for (const row of rows) {
    const slug = /^\/posts\/([^/]+)\/?$/.exec(row.requestPath ?? '')?.[1];
    if (!slug) continue;
    // Kirillcha manzil statistikada %D0%B0… ko'rinishida ham kelishi mumkin
    const name = safeDecode(slug);
    visitors.set(name, (visitors.get(name) ?? 0) + (row.visitors ?? 0));
  }
  return [...visitors].sort((a, b) => b[1] - a[1]).map(([slug]) => slug);
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

// Vercel Web Analytics'dagi o'qilish soni. Post sahifalari statik, shuning uchun ro'yxat har deploy'da yangilanadi.
// Kalit bo'lmasa yoki API javob bermasa bo'sh ro'yxat qaytadi: statistika tufayli build to'xtab qolmasin
async function fetchPopularSlugs(): Promise<string[]> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) return [];

  const now = Date.now();
  const query = new URLSearchParams({
    ...VERCEL_PROJECT,
    by: 'requestPath',
    since: new Date(now - PERIOD_DAYS * 86_400_000).toISOString(),
    until: new Date(now).toISOString(),
    filter: "startswith(requestPath, '/posts/')",
    limit: '50',
  });
  try {
    const response = await fetch(`${API_URL}?${query}`, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return rankSlugs((await response.json()).data);
  } catch (error) {
    console.warn('Most popular: Vercel statistikasi olinmadi, o\'rniga "Long reads" chiqadi.', error);
    return [];
  }
}

// Bitta build jarayonida hamma post sahifasi uchun bir marta so'raladi
let popularSlugs: Promise<string[]> | undefined;
export function getPopularSlugs() {
  return (popularSlugs ??= fetchPopularSlugs());
}
