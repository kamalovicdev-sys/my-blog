import { slugify } from '@/lib/slug';
import type { Topic } from '@/lib/topics';

export const TOPICS_PATH = 'content/topics.json';

// Brauzerdan kelgan ro'yxatni tekshiradi: xato bo'lsa matn, aks holda mavzular qaytaradi.
// Manzil faqat yangi mavzuda nomdan yasaladi: nomi o'zgarsa ham eski havolalar ishlayveradi
export function parseTopics(value: unknown): Topic[] | string {
  if (!Array.isArray(value)) return 'Topics are missing';

  const topics: Topic[] = [];
  for (const item of value) {
    const name = String(item?.name ?? '').trim();
    if (!name) return 'Every topic needs a name';
    const description = String(item.description ?? '').trim();
    if (!description) return `Add a description to "${name}"`;
    const slug = slugify(String(item.slug || name));
    if (!slug) return `The name "${name}" needs at least one letter or number`;
    if (topics.some((topic) => topic.slug === slug)) return `"${name}" needs a different name: /topics/${slug} is already taken`;

    const tags = Array.isArray(item.tags) ? item.tags.map((tag: unknown) => String(tag).trim()).filter(Boolean) : [];
    topics.push({ slug, name, description, tags });
  }
  return topics;
}
