import { redirect } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import TopicsEditor from "@/components/admin/TopicsEditor";
import { getFile, GitHubError } from "@/lib/admin/github";
import { collectTags, listPosts } from "@/lib/admin/posts";
import { getAdminSession } from "@/lib/admin/session";
import { TOPICS_PATH } from "@/lib/admin/topics-file";
import { slugify } from "@/lib/slug";

export default async function TopicsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin");

  let file, rows;
  try {
    [file, rows] = await Promise.all([getFile(session.accessToken, TOPICS_PATH), listPosts(session.accessToken)]);
  } catch (error) {
    if (error instanceof GitHubError && error.status === 401) redirect("/admin");
    throw error;
  }

  // Saytda ko'rinib turgan postlarning teglari: har bir mavzudagi postlar soni shundan hisoblanadi
  const livePostTags = rows.flatMap((row) => (row.ok && !row.draft && !row.scheduled ? [row.tags.map(slugify)] : []));

  return (
    <>
      {/* Saqlangandan keyin sha o'zgaradi va Deploy tugmasi holatni qayta so'raydi */}
      <AdminHeader key={file.sha} login={session.login} />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <TopicsEditor initial={JSON.parse(file.text)} sha={file.sha} tags={collectTags(rows)} livePostTags={livePostTags} />
      </main>
    </>
  );
}
