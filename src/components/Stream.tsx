"use client";
import { useState } from "react";
import { SideStory } from "@/components/Story";
import { StreamEntries } from "@/components/StreamEntry";
import { formatDate } from "@/lib/date";
import type { PostMeta } from "@/lib/posts";

type Props = {
  posts: PostMeta[];
  // Shuncha post ko'rsatiladi, qolgani "Show more posts" bilan ochiladi
  pageSize?: number;
  // Bosh sahifadagi tor ustun: hamma postlar kichik va kunlarga ajratilmaydi (sana har birining ostida yoziladi)
  compact?: boolean;
};

// Ketma-ket kelgan bir kunlik postlar bitta guruh: postlar sana bo'yicha tartiblangan
function groupByDate(posts: PostMeta[]) {
  const groups: { date: string; posts: PostMeta[] }[] = [];
  for (const post of posts) {
    const last = groups.at(-1);
    if (last?.date === post.date) last.posts.push(post);
    else groups.push({ date: post.date, posts: [post] });
  }
  return groups;
}

// Postlar lentasi: bosh sahifada, mavzu va teg sahifalarida
export default function Stream({ posts, pageSize = 10, compact = false }: Props) {
  const [visible, setVisible] = useState(pageSize);
  const shown = posts.slice(0, visible);

  return (
    <div>
      {compact ? (
        shown.map((post) => <SideStory key={post.slug} post={post} />)
      ) : (
        groupByDate(shown).map((group) => (
          <section key={group.date}>
            <h2 className="mt-7 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-faint">
              <time dateTime={group.date}>{formatDate(group.date)}</time>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </h2>
            <StreamEntries posts={group.posts} />
          </section>
        ))
      )}

      {visible < posts.length && (
        <div className="flex justify-center pt-8">
          <button
            type="button"
            onClick={() => setVisible((count) => count + pageSize)}
            className="h-12 rounded-full border border-line-strong px-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-violet transition hover:border-violet"
          >
            Show more posts
          </button>
        </div>
      )}
    </div>
  );
}
