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

// Maqola yonidagi raqamli ro'yxat, orqasida sarlavhaning o'zi yirik va tik yozilgan (The Verge uslubi).
// min-h: ro'yxat qisqa bo'lsa ham tik yozuv to'liq sig'adi
export function RankedPosts({ title, posts }: { title: string; posts: PostMeta[] }) {
  return (
    <section aria-labelledby="ranked-title" className="relative isolate min-h-[512px]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 rotate-180 select-none whitespace-nowrap font-display text-[96px] leading-none text-violet-deep [writing-mode:vertical-rl] xl:-right-5"
      >
        {title}
      </span>
      <h2 id="ranked-title" className="font-headline text-xl font-extrabold text-violet">{title}</h2>
      <ol className="mt-1">
        {posts.map((post, index) => (
          <li key={post.slug} className="relative py-4 not-last:after:absolute not-last:after:bottom-0 not-last:after:left-0 not-last:after:h-px not-last:after:w-3/5 not-last:after:bg-muted">
            <Link href={`/posts/${post.slug}`} className="group flex gap-3.5">
              <span aria-hidden="true" className="w-3 shrink-0 font-headline text-[17px] font-extrabold leading-tight text-violet">{index + 1}</span>
              <span className="line-clamp-4 font-headline text-[17px] font-bold leading-tight decoration-2 underline-offset-4 group-hover:underline">{post.title}</span>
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
