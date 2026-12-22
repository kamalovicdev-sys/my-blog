"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Plus, Trash2 } from "lucide-react";
import { Field, INPUT_CLASS } from "@/components/admin/SettingsPanel";
import TagInput, { splitTags } from "@/components/admin/TagInput";
import Toast, { type Notice } from "@/components/admin/Toast";
import { slugify } from "@/lib/slug";
import { topicHasTag, type Topic } from "@/lib/topics";

type Props = {
  initial: Topic[];
  sha: string;
  // Postlarda ishlatilgan hamma teglar, ko'p ishlatilgani oldin
  tags: string[];
  // Saytdagi har bir postning teg sluglari
  livePostTags: string[][];
};

export default function TopicsEditor({ initial, sha, tags, livePostTags }: Props) {
  const router = useRouter();
  const [topics, setTopics] = useState(initial);
  // GitHub'dagi oxirgi saqlangan holat
  const [saved, setSaved] = useState({ topics: initial, sha });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const dirty = JSON.stringify(topics) !== JSON.stringify(saved.topics);
  const unusedTags = tags.filter((tag) => !topics.some((topic) => topicHasTag(topic, slugify(tag))));
  // Hali hech bir mavzuda yo'q teglar birinchi taklif qilinadi
  const suggestions = [...new Set([...unusedTags, ...tags])];

  // Saqlanmagan o'zgarishlar bilan sahifadan chiqishda ogohlantirish: yopish/yangilash va sayt ichidagi havolalar.
  // shortcut: brauzerning Back tugmasi ushlanmaydi, kerak bo'lsa PostEditor'dagi kabi localStorage'ga saqlash kerak
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    const guardLinks = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a[href]:not([target])");
      if (link && !window.confirm("Leave without saving your topic changes?")) event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", guardLinks, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", guardLinks, true);
    };
  }, [dirty]);

  const edit = (next: Topic[]) => {
    setTopics(next);
    setNotice(null);
  };
  const update = (index: number, patch: Partial<Topic>) => edit(topics.map((topic, i) => (i === index ? { ...topic, ...patch } : topic)));

  const remove = (index: number) => {
    const { slug, name } = topics[index];
    if (slug && !window.confirm(`Delete "${name}"? Its posts stay on the site, but /topics/${slug} stops working once you save.`)) return;
    edit(topics.filter((_, i) => i !== index));
  };

  const save = async () => {
    setBusy(true);
    setNotice(null);
    try {
      const response = await fetch("/api/admin/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topics, sha: saved.sha }),
      });
      const result = await response.json();
      if (response.status === 401) {
        setNotice({ kind: "error", text: result.error, link: { href: "/admin/login", label: "Sign in (new tab)" } });
        return;
      }
      if (!response.ok) throw new Error(result.error);
      setTopics(result.topics);
      setSaved(result);
      setNotice({ kind: "success", text: "Saved. The site will refresh in about a minute." });
      router.refresh();
    } catch (error) {
      setNotice({ kind: "error", text: error instanceof Error ? error.message : String(error) });
    } finally {
      setBusy(false);
    }
  };

  return (
    // Saqlash paytida maydonlar yopiladi: javob kelganda yangi yozilgan matn yo'qolib qolmasin
    <fieldset disabled={busy} className="min-w-0">
      <div className="sticky top-14 z-20 -mx-4 flex items-center justify-between gap-3 bg-background/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Topics</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => edit([...topics, { slug: "", name: "", description: "", tags: [] }])}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-gray-700 px-3 py-1.5 text-sm font-semibold text-gray-300 hover:border-gray-400 hover:text-white transition"
          >
            <Plus className="size-4" />
            Add topic
          </button>
          <button
            onClick={save}
            disabled={!dirty}
            className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-background hover:bg-gray-200 disabled:opacity-50 transition"
          >
            {busy && <LoaderCircle className="size-4 animate-spin" />}
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-gray-400">A post appears under a topic when it has at least one of the topic&apos;s tags.</p>

      {unusedTags.length > 0 && (
        <section aria-labelledby="unused-tags" className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4">
          <h2 id="unused-tags" className="text-sm font-bold text-amber-200">Tags without a topic</h2>
          <p className="mt-1 text-sm text-gray-400">Posts that only have these tags are not in any topic. Add the tags to a topic below.</p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-gray-300">
            {unusedTags.map((tag) => <span key={tag}>#{tag}</span>)}
          </p>
        </section>
      )}

      <ul className="mt-6 space-y-4">
        {topics.map((topic, index) => {
          const slug = topic.slug || slugify(topic.name);
          const count = livePostTags.filter((postTags) => postTags.some((tag) => topicHasTag(topic, tag))).length;
          return (
            <li key={index} className="space-y-5 rounded-xl border border-gray-700/70 bg-surface p-4 sm:p-5">
              <Field label="Name">
                <input value={topic.name} onChange={(event) => update(index, { name: event.target.value })} autoFocus={!topic.slug} aria-label="Topic name" placeholder="History" className={INPUT_CLASS} />
              </Field>
              <Field label="Description" hint="Shown on the topic page and in search results.">
                <input value={topic.description} onChange={(event) => update(index, { description: event.target.value })} aria-label="Topic description" className={INPUT_CLASS} />
              </Field>
              <Field label="Tags" hint="Press Enter or comma to add a tag.">
                <TagInput value={topic.tags.join(", ")} onChange={(value) => update(index, { tags: splitTags(value) })} suggestions={suggestions} />
              </Field>
              <div className="flex items-center justify-between gap-3 border-t border-gray-700/70 pt-3 text-xs text-gray-500">
                <p className="min-w-0 break-words">
                  /topics/{slug} · {count === 0 ? <span className="text-amber-300">No live posts, so it is hidden on the site</span> : `${count} ${count === 1 ? "post" : "posts"}`}
                </p>
                <button
                  onClick={() => remove(index)}
                  aria-label={`Delete topic ${topic.name}`}
                  className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-500/10 transition"
                >
                  <Trash2 className="size-4" />
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {notice && <Toast notice={notice} onClose={() => setNotice(null)} />}
    </fieldset>
  );
}
