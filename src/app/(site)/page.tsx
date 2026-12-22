import type { Metadata } from "next";
import HomeFeed from "@/components/HomeFeed";
import { HomeHero, TopStories } from "@/components/HomeHero";
import { SeriesList, TagCloud, TelegramCard, TopicChips } from "@/components/HomeRails";
import { StorySection } from "@/components/Story";
import { getAllSeries, getAllTags, getAllTopics, getPostsByTopic, getSortedPostsData, type PostMeta } from "@/lib/posts";
import { pageAlternates, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { alternates: pageAlternates("/") };

const TOP_STORIES = 4;
const TOPIC_STORIES = 4;

// Bosh sahifa (The Verge uslubi): chapda eng yangi maqola, undan keyingilari va mavzular bo'limlari, o'ngda hamma postlar lentasi
export default function Home() {
  const posts = getSortedPostsData();
  const topics = getAllTopics().filter((topic) => topic.count > 0);
  const series = getAllSeries();

  const hero = posts.find((post) => post.imageUrl) ?? posts[0];
  const top = posts.filter((post) => post !== hero).slice(0, TOP_STORIES);

  // Tepada ko'rsatilgan maqola pastdagi bo'limda takrorlanmaydi. Mavzuning hamma maqolasi tepada chiqqan bo'lsa,
  // bo'lim baribir qoladi: keng ekranda mavzu sahifasiga shu yerdan o'tiladi
  const used = new Set([hero, ...top].map((post) => post?.slug));
  const pick = (all: PostMeta[]) => {
    const fresh = all.filter((post) => !used.has(post.slug));
    const picked = (fresh.length > 0 ? fresh : all).slice(0, TOPIC_STORIES);
    picked.forEach((post) => used.add(post.slug));
    return picked;
  };

  return (
    <>
      {/* Blog nomi rasm yonida bezak sifatida yozilgan, ekran o'quvchilar va qidiruv tizimlari uchun h1 kerak */}
      <h1 className="sr-only">{SITE_NAME}</h1>
      <HomeFeed posts={posts}>
        <div className="flex flex-col gap-12 lg:gap-16">
          {hero && <HomeHero post={hero} />}
          {top.length > 0 && <TopStories posts={top} />}
          <TopicChips topics={topics} />
          {topics.map((topic) => (
            <StorySection key={topic.slug} title={topic.name} description={topic.description} href={`/topics/${topic.slug}`} posts={pick(getPostsByTopic(topic.slug))} />
          ))}
          {series.length > 0 && <SeriesList series={series} />}
          <TelegramCard />
          <TagCloud tags={getAllTags()} />
        </div>
      </HomeFeed>
    </>
  );
}
