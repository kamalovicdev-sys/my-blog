import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/date";
import type { PostMeta } from "@/lib/posts";
import { seriesLabel } from "@/lib/series";
import { AUTHOR_NAME } from "@/lib/site";

// Bosh sahifa va "Read next" uchun maqola ko'rinishlari (The Verge uslubi)

// Rasm kesilmaydi: ko'p muqovalarda yozuv bor. Ramkalar 16:9, boshqa nisbatdagi rasm yonida fon ko'rinadi.
// Tashqi saytlardagi rasmlar next.config'da ruxsat etilmagan, ular o'zgarishsiz ko'rsatiladi
export function StoryImage({ url, sizes, eager = false }: { url: string; sizes: string; eager?: boolean }) {
  return (
    <Image
      src={url}
      alt=""
      fill
      sizes={sizes}
      unoptimized={!url.startsWith("/")}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className="object-contain"
    />
  );
}

export function SeriesFlag({ post }: { post: PostMeta }) {
  if (!post.series) return null;
  return <p className="w-fit bg-alert px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white">{seriesLabel(post.series)}</p>;
}

export function StoryMeta({ post }: { post: PostMeta }) {
  return (
    <p className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-faint">
      <span className="text-violet">{AUTHOR_NAME}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{post.readingTime} min</span>
      {post.draft && <span className="text-amber-400">Draft</span>}
      {post.scheduled && <span className="text-accent">Scheduled</span>}
    </p>
  );
}

// Bo'lim sarlavhasi: "Technology / Systems, databases and AI."
export function SectionHeading({ title, description, href }: { title: string; description?: string; href?: string }) {
  return (
    <h2 className="border-t-[3px] border-violet pt-2.5 font-headline text-2xl leading-tight sm:text-[26px]">
      {href ? <Link href={href} className="font-extrabold decoration-2 underline-offset-4 hover:underline">{title}</Link> : <span className="font-extrabold">{title}</span>}
      {description && (
        <>
          {/* Oddiy bo'sh joy: usiz nom va tavsif bitta uzun so'z bo'lib, telefonda qatorga sig'maydi */}
          {" "}<span aria-hidden="true" className="font-normal text-violet">/</span>{" "}
          <span className="font-sans font-light text-prose">{description}</span>
        </>
      )}
    </h2>
  );
}

// Bo'limning birinchi maqolasi: katta rasm. wide: bo'limda bitta maqola bo'lsa, matn rasmning yonida turadi
function LeadStory({ post, wide }: { post: PostMeta; wide: boolean }) {
  return (
    <article className={`flex flex-col gap-4 ${wide ? "sm:flex-row sm:gap-6" : ""}`}>
      {post.imageUrl && (
        <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true" className={`relative block aspect-video overflow-hidden bg-surface ${wide ? "sm:w-1/2 sm:shrink-0 sm:self-start" : ""}`}>
          <StoryImage url={post.imageUrl} sizes="(min-width: 1024px) 380px, 100vw" />
        </Link>
      )}
      <div className="flex min-w-0 flex-col gap-2.5">
        <SeriesFlag post={post} />
        <h3 className="font-headline text-[26px] font-extrabold leading-[1.08] tracking-tight sm:text-[28px]">
          <Link href={`/posts/${post.slug}`} className="decoration-2 underline-offset-4 hover:underline">{post.title}</Link>
        </h3>
        <p className="line-clamp-4 font-serif text-lg leading-[1.4] text-prose">{post.description}</p>
        <StoryMeta post={post} />
      </div>
    </article>
  );
}

// Sarlavha butun kenglikda, ostida tavsif va o'ngda kichik rasm: bo'limning qolgan maqolalari va o'ngdagi lenta
export function SideStory({ post }: { post: PostMeta }) {
  return (
    <article className="flex flex-col gap-2.5 border-b border-line py-5">
      <SeriesFlag post={post} />
      <h3 className="font-headline text-lg font-extrabold leading-[1.15]">
        <Link href={`/posts/${post.slug}`} className="decoration-2 underline-offset-4 hover:underline">{post.title}</Link>
      </h3>
      <div className="flex gap-4">
        <p className="line-clamp-4 min-w-0 flex-1 self-start font-serif text-base leading-[1.35] text-prose">{post.description}</p>
        {post.imageUrl && (
          <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true" className="relative aspect-video w-40 shrink-0 self-start overflow-hidden bg-surface">
            <StoryImage url={post.imageUrl} sizes="160px" />
          </Link>
        )}
      </div>
      <StoryMeta post={post} />
    </article>
  );
}

// Sarlavha ostida bitta katta va yonida bir nechta kichik maqola
export function StorySection({ posts, ...heading }: { title: string; description?: string; href?: string; posts: PostMeta[] }) {
  // Ikkita maqola teng ustunlarda: bitta kichigi katta maqola yonida bo'sh joy qoldirar edi
  const leads = posts.slice(0, posts.length === 2 ? 2 : 1);
  const rest = posts.slice(leads.length);
  return (
    <section>
      <SectionHeading {...heading} />
      <div className={`mt-6 grid gap-x-8 ${leads.length === 2 ? "gap-y-10" : "gap-y-2"} ${posts.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {leads.map((post) => <LeadStory key={post.slug} post={post} wide={posts.length === 1} />)}
        {rest.length > 0 && (
          <div className="max-sm:border-t max-sm:border-line sm:-mt-5 [&>*:last-child]:border-0">
            {rest.map((post) => <SideStory key={post.slug} post={post} />)}
          </div>
        )}
      </div>
    </section>
  );
}
