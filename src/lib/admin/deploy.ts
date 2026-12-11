import { summarizeDeploy, type DeploySummary } from './commits';
import { listRecentCommits } from './github';

// Saytdagi versiya shuncha commit ichida topilmasa, o'zgarishlar "100+" deb ko'rsatiladi
const COMMIT_LIMIT = 100;

export type DeployStatus = DeploySummary & {
  // Vercel'da DEPLOY_HOOK_URL berilgan: tugma build boshlay oladi
  configured: boolean;
};

export async function getDeployStatus(token: string): Promise<DeployStatus> {
  // next.config.ts build paytida Vercel'ning VERCEL_GIT_COMMIT_SHA qiymatini shu yerga yozadi
  const deployed = process.env.BUILD_COMMIT || null;
  const commits = await listRecentCommits(token, COMMIT_LIMIT);
  return { configured: Boolean(process.env.DEPLOY_HOOK_URL), ...summarizeDeploy(commits, deployed, Date.now()) };
}

// Vercel Deploy Hook: branch'ning eng oxirgi holatini build qilib saytga chiqaradi
export async function triggerDeploy() {
  const hook = process.env.DEPLOY_HOOK_URL;
  if (!hook) return { ok: false as const, error: 'DEPLOY_HOOK_URL is not set in Vercel' };
  const response = await fetch(hook, { method: 'POST', cache: 'no-store' });
  if (!response.ok) return { ok: false as const, error: `Vercel deploy hook failed: HTTP ${response.status}` };
  return { ok: true as const };
}
