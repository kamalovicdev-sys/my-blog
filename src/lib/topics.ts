import topics from '../../content/topics.json';
import { slugify } from './slug';

export type Topic = { slug: string; name: string; description: string; tags: string[] };

// Bosh sahifadagi mavzular (admin paneldagi Topics sahifasida tahrirlanadi). Har biri bir nechta tegni birlashtiradi:
// post shu teglardan biriga ega bo'lsa, mavzuga kiradi. Mavzuga qo'shilmagan teg faqat o'z teg sahifasida ko'rinadi
export const TOPICS: Topic[] = topics;

// "Linux" va "linux" bitta teg: solishtirish slug orqali
export function topicHasTag(topic: Topic, tagSlug: string) {
  return topic.tags.some((tag) => slugify(tag) === tagSlug);
}
