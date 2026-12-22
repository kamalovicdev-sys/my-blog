import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPostSlugs, getLongReads, getPostData, getPostMeta, getRelatedPosts, getSeriesPosts } from "@/lib/posts";
import { pageAlternates, SITE_NAME, SITE_URL } from "@/lib/site";
import CodeCopyButtons from "@/components/CodeCopyButtons";
import Comments from "@/components/Comments";
import { LongReads } from "@/components/HomeRails";
import PostBody from "@/components/PostBody";
import PostHero from "@/components/PostHero";
import ReadingProgress from "@/components/ReadingProgress";
import SeriesBox from "@/components/SeriesBox";
import ShareButtons from "@/components/ShareButtons";
import { StorySection } from "@/components/Story";
import TableOfContents from "@/components/TableOfContents";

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

  return (
    <>
      <ReadingProgress />
      <CodeCopyButtons />
      <article>
        <PostHero post={postData} deck={postData.deck} imageUrl={postData.heroImage} />

        <div className="mx-auto grid max-w-[1148px] px-4 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:gap-x-16 xl:pl-[124px] xl:gap-x-20">
          <div className="mx-auto w-full min-w-0 max-w-[640px]">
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

          <aside className="max-lg:hidden">
            {showToc ? (
              <nav aria-label="Contents" className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto border-t-[3px] border-violet pt-2.5">
                <p className="mb-4 font-headline text-xl font-extrabold">Contents</p>
                <TableOfContents items={postData.toc} />
              </nav>
            ) : (
              <LongReads posts={getLongReads(6).filter((post) => post.slug !== slug).slice(0, 5)} />
            )}
          </aside>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <div className="mx-auto max-w-[1148px] px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <StorySection title="Read next" posts={relatedPosts} />
        </div>
      )}
    </>
  );
}
