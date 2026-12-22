"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Stream from "@/components/Stream";
import type { PostMeta } from "@/lib/posts";

type Tab = "front" | "latest" | "long";

const TABS: { id: Tab; label: string }[] = [
  { id: "front", label: "Top stories" },
  { id: "latest", label: "Latest" },
  { id: "long", label: "Long reads" },
];

const ACTIVE = "bg-violet-deep text-white";

function matches(post: PostMeta, query: string) {
  const text = [post.title, post.description, post.series?.name ?? "", ...post.tags.map((tag) => tag.name)].join(" ");
  return text.toLowerCase().includes(query);
}

// Keng ekranda chapda asosiy maqolalar (children), o'ngda hamma postlar lentasi. Telefonda ular "Top stories" va "Latest" tablariga bo'linadi
export default function HomeFeed({ posts, children }: { posts: PostMeta[]; children: React.ReactNode }) {
  const [tab, setTab] = useState<Tab>("front");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const list = useMemo(() => {
    const found = query ? posts.filter((post) => matches(post, query)) : posts;
    return tab === "long" ? [...found].sort((a, b) => b.readingTime - a.readingTime) : found;
  }, [posts, query, tab]);
  const showFront = tab === "front" && !query;

  return (
    // Keng ekranda hamma blok bitta qatorda: tablar butun ustun bo'ylab yopishib turishi uchun lenta bilan bitta katakda
    <div className="mx-auto max-w-[1240px] px-4 pb-20 pt-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-x-14 lg:pt-10 xl:grid-cols-[minmax(0,1fr)_350px] xl:gap-x-20">
      <div className="z-30 lg:pointer-events-none lg:col-start-2 lg:row-start-1">
        <div
          role="group"
          aria-label="Choose posts"
          className="flex rounded-full bg-surface p-1 font-mono text-xs font-bold lg:pointer-events-auto lg:sticky lg:top-4 lg:ml-auto lg:w-fit lg:shadow-lg lg:shadow-background"
        >
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              // Keng ekranda "Top stories" doim chapda turadi, u yerda lentaning boshlang'ich holati "Latest"
              className={`h-10 whitespace-nowrap rounded-full px-3 transition max-lg:flex-1 sm:px-5 ${id === "front" ? "lg:hidden" : ""} ${
                tab === id ? ACTIVE : tab === "front" && id === "latest" ? "text-muted hover:text-white lg:bg-violet-deep lg:text-white" : "text-muted hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <label className="relative mt-3 block lg:col-start-2 lg:row-start-1 lg:mt-16 lg:self-start">
        <span className="sr-only">Search posts</span>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" />
        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search posts"
          className="h-11 w-full scroll-mt-20 rounded-full border border-line bg-transparent pl-10 pr-4 text-[15px] text-white outline-none placeholder:text-faint focus:border-muted [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      <div className={`min-w-0 max-lg:mt-6 lg:col-start-1 lg:row-start-1 ${showFront ? "" : "max-lg:hidden"}`}>{children}</div>

      <section
        aria-label="All posts"
        className={`min-w-0 lg:relative lg:col-start-2 lg:row-start-1 lg:pt-28 lg:before:absolute lg:before:inset-y-0 lg:before:-left-7 lg:before:border-l lg:before:border-dashed lg:before:border-line-strong xl:before:-left-10 ${showFront ? "max-lg:hidden" : ""}`}
      >
        {list.length === 0 ? (
          <p className="py-12 text-center text-muted">No posts found</p>
        ) : (
          // Qidiruvda hamma topilganlar birdaniga ko'rsatiladi. key: tab almashsa "Show more" boshidan hisoblanadi
          <Stream key={`${tab === "long"}:${query}`} posts={list} pageSize={query ? list.length : 16} compact />
        )}
      </section>
    </div>
  );
}
