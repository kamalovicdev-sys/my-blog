import Link from "next/link";
import { SectionHeading } from "@/components/Story";
import type { PostMeta, Tag } from "@/lib/posts";
import { SOCIAL } from "@/lib/site";

type TopicCount = { slug: string; name: string; count: number };
type SeriesGroup = { name: string; slug: string; posts: PostMeta[] };

function RailHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-faint">
      {children}
    </h2>
  );
}

// Tor ekranda mavzular yonga suriladigan qator bo'lib turadi. Keng ekranda har bir mavzuning o'z bo'limi ko'rinib turadi
export function TopicChips({ topics }: { topics: TopicCount[] }) {
  return (
    <nav aria-label="Topics" className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden">
      {topics.map((topic) => (
        <Link
          key={topic.slug}
          href={`/topics/${topic.slug}`}
          className="flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-3.5 text-[15px] transition hover:border-line-strong"
        >
          <span aria-hidden="true" className="text-violet">/</span>
          {topic.name}
          <span className="text-faint">{topic.count}</span>
        </Link>
      ))}
    </nav>
  );
}

// Seriya birinchi qismidan boshlab o'qiladi
export function SeriesList({ series }: { series: SeriesGroup[] }) {
  return (
    <section>
      <SectionHeading title="Series" description="Big subjects in several parts." />
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {series.map(({ slug, name, posts }) => (
          <li key={slug} className="border-b border-line">
            <Link href={`/posts/${posts[0].slug}`} className="group flex items-baseline gap-3 py-4">
              <span className="flex-1 font-headline text-lg font-extrabold leading-tight decoration-2 underline-offset-4 group-hover:underline">{name}</span>
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.1em] text-violet">{posts.length} {posts.length === 1 ? "part" : "parts"}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// O'qish vaqti eng uzun postlar: mundarijasi yo'q maqolaning yonida
export function LongReads({ posts }: { posts: PostMeta[] }) {
  return (
    <section aria-labelledby="long-reads-title" className="border-t-4 border-violet pt-3">
      <h2 id="long-reads-title" className="font-headline text-[22px] font-extrabold">Long reads</h2>
      <ol>
        {posts.map((post, index) => (
          <li key={post.slug} className="border-b border-line last:border-0">
            <Link href={`/posts/${post.slug}`} className="group flex gap-4 py-4">
              <span aria-hidden="true" className="w-[30px] shrink-0 font-display text-[44px] leading-[0.9] text-violet">{index + 1}</span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-headline text-[17px] font-bold leading-tight underline-offset-4 group-hover:underline">{post.title}</span>
                <span className="font-mono text-[11px] uppercase text-faint">{post.readingTime} min</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TelegramCard() {
  const handle = SOCIAL.telegramChannel.replace(/^https?:\/\/t\.me\//, "");
  return (
    <section aria-labelledby="telegram-title" className="flex flex-col gap-3 bg-violet-deep p-6 max-sm:-mx-4 max-sm:px-4">
      <h2 id="telegram-title" className="font-display text-[34px] font-normal leading-none text-white">Get every new post in Telegram</h2>
      <p className="font-serif text-base leading-normal text-[#e6dfff]">Get new posts in the Telegram channel.</p>
      <a
        href={SOCIAL.telegramChannel}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 items-center justify-center self-start bg-white px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#2a0a8f] transition hover:bg-[#ece8ff] max-lg:self-stretch"
      >
        Join @{handle}
      </a>
    </section>
  );
}

export function TagCloud({ tags }: { tags: Tag[] }) {
  return (
    <section aria-labelledby="tags-title" className="flex flex-col gap-3">
      <RailHeading id="tags-title">Tags</RailHeading>
      <p className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs">
        {tags.map((tag) => (
          <Link key={tag.slug} href={`/tags/${tag.slug}`} className="text-muted hover:text-white">
            [{tag.name}]
          </Link>
        ))}
      </p>
    </section>
  );
}
