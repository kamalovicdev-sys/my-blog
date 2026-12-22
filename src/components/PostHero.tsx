import Link from "next/link";
import { SeriesFlag, StoryImage } from "@/components/Story";
import { formatDate } from "@/lib/date";
import type { PostMeta } from "@/lib/posts";
import { AUTHOR_NAME } from "@/lib/site";

// Sarlavhalar 15 dan 200 belgigacha bo'ladi. Rasm bo'lmasa sarlavhaga butun kenglik tegadi
function titleSize(title: string, wide: boolean) {
  if (title.length > 130) return wide ? "text-3xl sm:text-[44px]" : "text-[28px] sm:text-[32px]";
  if (title.length > 80) return wide ? "text-[34px] sm:text-[52px]" : "text-[32px] sm:text-[38px]";
  if (title.length > 45) return wide ? "text-4xl sm:text-[64px]" : "text-4xl sm:text-[46px]";
  return wide ? "text-[42px] sm:text-[80px]" : "text-[42px] sm:text-[60px]";
}

// Maqolaning tepasi: to'liq kenglikdagi rangli blok, u header ostiga ham o'tadi (header va logo ranglari .post-hero borligiga qarab o'zgaradi)
export default function PostHero({ post, deck, imageUrl }: { post: PostMeta; deck: string | null; imageUrl: string | null }) {
  return (
    <header className="post-hero relative overflow-x-clip">
      <div aria-hidden="true" className="absolute inset-x-0 -top-24 bottom-0 -z-20 bg-violet-deep" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-28 -z-10 select-none font-display text-[clamp(130px,19vw,270px)] leading-none text-white/10">
        {AUTHOR_NAME}
      </span>

      <div className={`mx-auto grid max-w-[1240px] gap-8 px-4 pb-10 pt-12 sm:px-6 sm:pb-14 lg:pt-20 ${imageUrl ? "lg:grid-cols-[6fr_5fr] lg:gap-10" : ""}`}>
        <div className="flex min-w-0 flex-col gap-4 lg:justify-center">
          <SeriesFlag post={post} />
          {post.tags.length > 0 && (
            <p className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em]">
              {post.tags.map((tag) => (
                <Link key={tag.slug} href={`/tags/${tag.slug}`} className="text-white underline-offset-4 hover:underline">{tag.name}</Link>
              ))}
            </p>
          )}
          {/* Har bir qator ostida ingichka chiziq: fon balandligi bitta qatorga (1lh) teng */}
          <h1
            className={`break-words font-headline font-extrabold leading-[1.12] tracking-tight text-white [background:linear-gradient(to_top,rgb(255_255_255/0.28)_1px,transparent_1px)_0_0/100%_1lh] ${titleSize(post.title, !imageUrl)}`}
          >
            {post.title}
          </h1>
          {deck && <p className="max-w-3xl text-xl font-light leading-snug text-white sm:text-2xl">{deck}</p>}
          <div className="text-sm leading-relaxed text-white">
            <p>by <span className="font-bold">{AUTHOR_NAME}</span></p>
            <p className="text-white/80">
              <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingTime} min read
              {post.draft && <span className="font-bold text-amber-300"> Draft</span>}
              {post.scheduled && <span className="font-bold text-amber-300"> Scheduled</span>}
            </p>
          </div>
        </div>
        {imageUrl && (
          // Rasm matnda takrorlanmaydi, shuning uchun bu yerda kesilmasdan, to'liq ko'rsatiladi
          <div className="relative aspect-video lg:order-first lg:self-center">
            <StoryImage url={imageUrl} sizes="(min-width: 1024px) 640px, 100vw" eager className="object-contain" />
          </div>
        )}
      </div>
    </header>
  );
}
