// Ishga tushirish: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/popular.test.mjs
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

const lib = new URL('../src/lib/', import.meta.url).href;
registerHooks({
  resolve: (specifier, context, next) => next(specifier.startsWith('./') && context.parentURL?.startsWith(lib) ? `${specifier}.ts` : specifier, context),
});
const { getPopularSlugs, rankSlugs } = await import('../src/lib/popular.ts');

test('postlar o‘quvchilar soni bo‘yicha tartiblanadi, boshqa manzillar tashlanadi', () => {
  const rows = [
    { requestPath: '/posts/kam', visitors: 2 },
    { requestPath: 'Others', visitors: 900 },
    { requestPath: '/', visitors: 500 },
    { requestPath: '/posts/kop', visitors: 7 },
    { requestPath: '/posts/%D0%B0', visitors: 4 },
    { requestPath: '/posts/а', visitors: 5 },
    { requestPath: '/posts/%ZZ', visitors: 1 },
  ];
  assert.deepEqual(rankSlugs(rows), ['а', 'kop', 'kam', '%ZZ']);
});
test('kalit bo‘lmasa so‘rov yuborilmaydi', async () => {
  delete process.env.VERCEL_ANALYTICS_TOKEN;
  globalThis.fetch = () => assert.fail('so‘rov ketdi');
  assert.deepEqual(await getPopularSlugs(), []);
});
