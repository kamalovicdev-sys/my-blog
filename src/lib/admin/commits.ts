// Admin panel commit xabarlari va ularning saytga ta'siri. Vercel har bir push'ni o'zi build qiladi (Hobby tarifida deploy uchun
// kredit olinmaydi), shuning uchun saqlangan o'zgarish bir-ikki daqiqada saytga chiqadi. Deploy tugmasi build yiqilganda kerak bo'ladi

// Netlify davridagi commitlarda qolgan belgi: ro'yxatda ko'rsatilmaydi
const LEGACY_SKIP_BUILD = '[skip netlify]';

// Vercel build odatda 1-2 daqiqada tugaydi. Shundan yangi build hali ketyapti deb hisoblanadi (server ham, Deploy tugmasi ham)
export const BUILD_WINDOW_MS = 10 * 60 * 1000;

// Post saytda ko'rinadimi: e'lon qilingan va sanasi kelgan (src/lib/posts.ts bilan bir xil qoida)
function isLive(draft: boolean, date: string, today: string) {
  return !draft && date <= today;
}

type SavedPost = { title: string; isNew: boolean; wasDraft: boolean; wasDate: string; draft: boolean; date: string; today: string };

export function saveCommitMessage({ title, isNew, wasDraft, wasDate, draft, date, today }: SavedPost) {
  const wasLive = !isNew && isLive(wasDraft, wasDate, today);
  const nowLive = isLive(draft, date, today);
  if (!wasLive && nowLive) return `Publish post: ${title}`;
  // Kelajak sana qo'yilsa post o'sha kungacha saytdan yo'qoladi
  if (wasLive && !nowLive) return `${draft ? 'Unpublish' : 'Reschedule'} post: ${title}`;
  if (wasLive) return `Update post: ${title}`;
  // Saytda yo'q va hozircha bo'lmaydi: qoralama yoki rejalashtirilgan post (u o'z kuni publish-scheduled.yml bilan chiqadi)
  return `${isNew ? 'Add' : 'Update'} ${draft ? 'draft' : 'scheduled post'}: ${title}`;
}

export function deleteCommitMessage({ title, wasDraft, wasDate, today }: Pick<SavedPost, 'title' | 'wasDraft' | 'wasDate' | 'today'>) {
  if (isLive(wasDraft, wasDate, today)) return `Delete post: ${title}`;
  return `Delete ${wasDraft ? 'draft' : 'scheduled post'}: ${title}`;
}

// Rasm o'zi saytni o'zgartirmaydi: u post bilan birga saqlanganda saytga chiqadi
export function imageCommitMessage(fileName: string) {
  return `Add image: ${fileName}`;
}

// Ro'yxatda ko'rsatiladigan nom: "Update post: Sarlavha [skip netlify]" → "Update post: Sarlavha"
export function commitLabel(message: string) {
  return message.split('\n')[0].replace(LEGACY_SKIP_BUILD, '').trim();
}

// Saytda ko'rinmaydigan o'zgarishlar: qoralama, rejalashtirilgan post va rasm
const OFF_SITE = /^(?:(?:Add|Update|Delete) (?:draft|scheduled post)|Add image): /;

// Commit saytni o'zgartiradimi. Admin paneldan tashqaridagi commitlar (kod o'zgarishi) ham saytni o'zgartiradi deb olinadi
export function changesSite(message: string) {
  return !OFF_SITE.test(commitLabel(message));
}

type Commit = { sha: string; message: string; date: string };

export type DeployChange = { label: string; count: number };

export type DeploySummary = {
  // Saytdagi versiya ma'lum (lokal `npm run dev`da noma'lum)
  known: boolean;
  // GitHub'dagi eng oxirgi commit
  head: string | null;
  // Saytga hali chiqmagan o'zgarishlar, eskisi oldin. Bir postning bir necha saqlanishi bitta qator bo'ladi
  changes: DeployChange[];
  // Saytdagi versiya o'qilgan commitlar ichida topilmadi: o'zgarishlar ko'rsatilganidan ko'p
  more: boolean;
  // Push bilan boshlangan build hozir ketyapti (eng oxirgi commit vaqti): u hamma o'zgarishni saytga chiqaradi
  buildingSince: string | null;
  // O'zgarishlar build'siz qoldi (build yiqilgan yoki boshlanmagan): Deploy tugmasi kerak
  needsDeploy: boolean;
};

function group(labels: string[]) {
  const changes = new Map<string, DeployChange>();
  for (const label of labels) {
    const change = changes.get(label) ?? { label, count: 0 };
    change.count += 1;
    // Oxirgi saqlangan joyiga o'tadi: ro'yxat oxirgi o'zgarish bo'yicha tartiblanadi
    changes.delete(label);
    changes.set(label, change);
  }
  return [...changes.values()];
}

// commits: branch'dagi oxirgi commitlar, yangisi oldin. deployed: saytdagi versiya build qilingan commit
export function summarizeDeploy(commits: Commit[], deployed: string | null, now: number): DeploySummary {
  const head = commits[0]?.sha ?? null;
  if (!deployed) return { known: false, head, changes: [], more: false, buildingSince: null, needsDeploy: true };

  const index = commits.findIndex((commit) => commit.sha === deployed);
  // Saytdagi versiyadan keyingi commitlar, eskisi oldin
  const newer = (index === -1 ? commits : commits.slice(0, index)).toReversed();
  const pending = newer.filter((commit) => changesSite(commit.message));

  // Vercel har bir push'ni build qiladi: eng oxirgi commit yaqinda bo'lsa, uning build'i hamma o'zgarishni saytga chiqaryapti
  const latest = newer.at(-1);
  const building = latest && now - new Date(latest.date).getTime() < BUILD_WINDOW_MS ? latest : null;

  return {
    known: true,
    head,
    changes: group(pending.map((commit) => commitLabel(commit.message))),
    more: index === -1,
    buildingSince: building?.date ?? null,
    needsDeploy: !building && (pending.length > 0 || index === -1),
  };
}
