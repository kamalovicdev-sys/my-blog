// Ishga tushirish: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/topics.test.mjs
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

// Node "@/..." yo'llarini tushunmaydi (ular tsconfig.json'da berilgan)
registerHooks({
  resolve: (specifier, context, next) =>
    next(specifier.startsWith('@/') ? new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url).href : specifier, context),
});
const { parseTopics } = await import('../src/lib/admin/topics-file.ts');
const { default: saved } = await import('../content/topics.json', { with: { type: 'json' } });

const topic = { slug: '', name: 'History', description: 'Past.', tags: ['Evolution'] };

test('saqlangan fayl o\'zgarishsiz qaytadi', () => assert.deepEqual(parseTopics(saved), saved));

test('yangi mavzu manzili nomdan yasaladi, eskisiniki nom o\'zgarsa ham qoladi', () => {
  assert.equal(parseTopics([{ ...topic, name: ' Earth & life ' }])[0].slug, 'earth-life');
  assert.equal(parseTopics([{ ...topic, slug: 'history', name: 'Past' }])[0].slug, 'history');
});

test('noto\'g\'ri ro\'yxat xato matnini qaytaradi', () => {
  assert.match(parseTopics(undefined), /missing/);
  assert.match(parseTopics([null]), /needs a name/);
  assert.match(parseTopics([{ ...topic, description: ' ' }]), /description/);
  assert.match(parseTopics([{ ...topic, name: '!!!' }]), /letter or number/);
  assert.match(parseTopics([topic, { ...topic, name: 'history' }]), /already taken/);
});

test('bo\'sh teglar tashlab yuboriladi', () => assert.deepEqual(parseTopics([{ ...topic, tags: [' a ', '', ' '] }])[0].tags, ['a']));
