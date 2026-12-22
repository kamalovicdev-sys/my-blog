import Link from "next/link";
import { SeriesFlag, StoryImage, StoryMeta } from "@/components/Story";
import type { PostMeta } from "@/lib/posts";

// Sarlavhalar 15 dan 200 belgigacha bo'ladi: uzuni kichikroq yoziladi, aks holda rasmni ekrandan surib chiqaradi
function headlineSize(title: string) {
  if (title.length > 110) return "text-[clamp(26px,5cqw,38px)] leading-[1.12]";
  if (title.length > 60) return "text-[clamp(32px,6.8cqw,52px)] leading-[1.06]";
  return "text-[clamp(38px,8.8cqw,68px)] leading-[1.02]";
}

// Blogning ochilishi: butun kenglikdagi rasm, ostida sarlavha (rasmdagi yozuv yopilmasin).
// O'lchamlar ustun kengligiga bog'langan (cqw), shuning uchun telefonda ham shu ko'rinish saqlanadi
export function HomeHero({ post }: { post: PostMeta }) {
  return (
    <div className="@container">
      <article>
        {post.imageUrl && (
          <div className="relative mb-6 aspect-video overflow-hidden bg-surface">
            <StoryImage url={post.imageUrl} sizes="(min-width: 1024px) 762px, 100vw" eager />
          </div>
        )}
        <div className="flex flex-col gap-3">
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

// Katta maqoladan keyingi to'rttasi: rasm va ostida sarlavha, ikki ustunda
export function TopStories({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug} className="flex flex-col gap-3.5 border-b border-line py-5">
          {post.imageUrl && (
            <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true" className="relative aspect-video overflow-hidden bg-surface">
              <StoryImage url={post.imageUrl} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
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
