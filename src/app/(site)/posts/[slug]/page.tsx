import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { getAllPostSlugs, getLongReads, getPostData, getPostMeta, getRelatedPosts, getSeriesPosts, type PostMeta } from "@/lib/posts";
import { getPopularSlugs } from "@/lib/popular";
import { pageAlternates, SITE_NAME, SITE_URL } from "@/lib/site";
import CodeCopyButtons from "@/components/CodeCopyButtons";
import Comments from "@/components/Comments";
import { RankedPosts } from "@/components/HomeRails";
import PostBody from "@/components/PostBody";
import PostHero from "@/components/PostHero";
import ReadingProgress from "@/components/ReadingProgress";
import SeriesBox from "@/components/SeriesBox";
import ShareButtons from "@/components/ShareButtons";
import { StorySection } from "@/components/Story";
import TableOfContents from "@/components/TableOfContents";

// Yon ustundagi ro'yxat. Statistikada bundan kam post bo'lsa, "Most popular" deyishga hali erta
const RANKED_POSTS = 5;

type Props = { params: Promise<{ slug: string }> };

// Postlar build paytida tayyorlanadi, content/posts'da yo'q manzillar 404 qaytaradi
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

// Kirillcha manzil %D0%B0… ko'rinishida keladi
async function readSlug(params: Props["params"]) {
  return decodeURIComponent((await params).slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = await readSlug(params);
  const post = getPostMeta(slug);
  if (!post) return {};

  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: pageAlternates(url),
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "uz_UZ",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      tags: post.tags.map((tag) => tag.name),
      images: post.imageUrl ? [post.imageUrl] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function Post({ params }: Props) {
  const slug = await readSlug(params);
  const postData = await getPostData(slug);
  if (!postData) notFound();

  const relatedPosts = getRelatedPosts(slug);
  const seriesPosts = postData.series ? getSeriesPosts(postData.series.slug) : [];
  // Mundarija faqat bir nechta bo'limli postlarda kerak
  const showToc = postData.toc.length >= 3;

  const others = (posts: (PostMeta | null)[]) => posts.filter((post) => post !== null && post.slug !== slug).slice(0, RANKED_POSTS) as PostMeta[];
  const popularPosts = others((await getPopularSlugs()).map(getPostMeta));
  const ranked =
    popularPosts.length === RANKED_POSTS ? { title: "Most popular", posts: popularPosts } : { title: "Long reads", posts: others(getLongReads(RANKED_POSTS + 1)) };

  return (
    <>
      <ReadingProgress />
      <CodeCopyButtons />
      <article>
        <PostHero post={postData} deck={postData.deck} imageUrl={postData.heroImage} />

        {/* Keng ekranda: chapda mundarija, o'rtada matn, o'ngda ro'yxat. Torroq ekranda ro'yxat matnning ostiga tushadi.
            overflow-x-clip: tik yozuvning chetlari telefonda sahifani kengaytirib yubormasin */}
        <div className="mx-auto grid max-w-[1240px] gap-x-20 overflow-x-clip px-4 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[200px_minmax(0,640px)] lg:justify-center xl:grid-cols-[184px_minmax(0,640px)_minmax(0,1fr)] xl:gap-x-14 min-[87.5rem]:max-w-[1336px] min-[87.5rem]:grid-cols-[200px_minmax(0,640px)_minmax(0,1fr)] min-[87.5rem]:gap-x-24">
          {showToc && (
            <aside className="max-lg:hidden">
              {/* overflow-x-hidden: strelka aylanayotganda chetga chiqib, gorizontal scroll ko'rsatmasin */}
              <nav aria-label="Contents" className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-x-hidden overflow-y-auto border-t-[3px] border-violet pt-2.5">
                <details open className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-headline text-xl font-extrabold transition hover:text-violet [&::-webkit-details-marker]:hidden">
                    Contents
                    <ChevronDown aria-hidden="true" className="size-5 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mt-4">
                    <TableOfContents items={postData.toc} />
                  </div>
                </details>
              </nav>
            </aside>
          )}

          <div className="mx-auto w-full min-w-0 max-w-[640px] lg:col-start-2">
            {postData.series && seriesPosts.length > 1 && <SeriesBox series={postData.series} posts={seriesPosts} currentSlug={slug} />}
            {showToc && (
              <details className="mb-8 border-y border-line-strong py-3 lg:hidden">
                <summary className="cursor-pointer font-headline font-bold">Contents</summary>
                <div className="mt-3">
                  <TableOfContents items={postData.toc} />
                </div>
              </details>
            )}
            <PostBody html={postData.contentHtml} />
            <ShareButtons url={`${SITE_URL}/posts/${slug}`} title={postData.title} />
            <Comments />
          </div>

          <aside className="mx-auto mt-16 w-full max-w-[640px] lg:col-start-2 xl:col-start-3 xl:row-start-1 xl:mt-0">
            {/* Ekran balandligining o'rtasida turadi: 16rem ro'yxat balandligining yarmi */}
            <div className="xl:sticky xl:top-[max(2rem,calc(50vh-16rem))]">
              <RankedPosts {...ranked} />
            </div>
          </aside>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <div className="mx-auto max-w-[1240px] px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <StorySection title="Read next" posts={relatedPosts} />
        </div>
      )}
    </>
  );
}
