import Link from "next/link";
import { SeriesFlag, StoryImage, StoryMeta } from "@/components/Story";
import type { PostMeta } from "@/lib/posts";
import { AUTHOR_NAME } from "@/lib/site";

// Sarlavhalar 15 dan 200 belgigacha bo'ladi: uzuni kichikroq yoziladi, aks holda rasmni butunlay yopib qo'yadi
function headlineSize(title: string) {
  if (title.length > 110) return "text-[clamp(26px,5cqw,38px)] leading-[1.12]";
  if (title.length > 60) return "text-[clamp(32px,6.8cqw,52px)] leading-[1.06]";
  return "text-[clamp(38px,8.8cqw,68px)] leading-[1.02]";
}

// Blogning ochilishi: tik yozilgan blog nomi rasmning chetiga tushib turadi, sarlavha esa rasmning pastki qismi ustiga chiqadi.
// O'lchamlar ustun kengligiga bog'langan (cqw), shuning uchun telefonda ham shu ko'rinish saqlanadi
export function HomeHero({ post }: { post: PostMeta }) {
  return (
    <div className="@container">
      <article className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 rotate-180 select-none font-display text-[19.5cqw] leading-[0.78] text-white [text-shadow:0_0_5cqw_rgb(23_33_45/0.55)] [writing-mode:vertical-rl]"
        >
          {AUTHOR_NAME}
        </span>
        <div className="relative ml-[13cqw] aspect-[4/5] overflow-hidden bg-surface sm:aspect-[1/1]">
          {post.imageUrl && <StoryImage url={post.imageUrl} sizes="(min-width: 1024px) 680px, 90vw" eager />}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-background from-20% via-background/85 via-50% to-transparent" />
        </div>
        <div className="relative z-20 -mt-[24cqw] ml-[21cqw] flex flex-col gap-3">
          <SeriesFlag post={post} />
          <h2 className={`font-display font-normal text-balance text-white ${headlineSize(post.title)}`}>
            <Link href={`/posts/${post.slug}`} className="decoration-[3px] underline-offset-8 hover:underline">{post.title}</Link>
          </h2>
          <p className="line-clamp-3 font-serif text-lg leading-[1.35] text-prose sm:text-[22px]">{post.description}</p>
          <StoryMeta post={post} />
        </div>
      </article>
    </div>
  );
}

// Katta maqoladan keyingi to'rttasi: kichik rasm va sarlavha, ikki ustunda
export function TopStories({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug} className="flex gap-4 border-b border-line py-5">
          {post.imageUrl && (
            <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true" className="relative size-[75px] shrink-0 overflow-hidden bg-surface">
              <StoryImage url={post.imageUrl} sizes="75px" />
            </Link>
          )}
          <div className="flex min-w-0 flex-col gap-2">
            <SeriesFlag post={post} />
            <h3 className="line-clamp-4 font-headline text-lg font-extrabold leading-[1.12] sm:text-xl">
              <Link href={`/posts/${post.slug}`} className="decoration-2 underline-offset-4 hover:underline">{post.title}</Link>
            </h3>
            <StoryMeta post={post} />
          </div>
        </li>
      ))}
    </ul>
  );
}
