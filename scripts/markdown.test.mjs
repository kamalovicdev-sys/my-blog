// Ishga tushirish: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test scripts/markdown.test.mjs
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';

// src/lib fayllari bir-birini kengaytmasiz import qiladi ("./slug"), Node esa .ts'ni talab qiladi
const lib = new URL('../src/lib/', import.meta.url).href;
registerHooks({
  resolve: (specifier, context, next) => next(specifier.startsWith('./') && context.parentURL?.startsWith(lib) ? `${specifier}.ts` : specifier, context),
});
const { getExcerpt, getLeadImage, renderMarkdown, stripMarkdown } = await import('../src/lib/markdown.ts');

const prices = [
  'mos ravishda $4/ $20 va $2/$10. Shunga',
  'kirish tokeniga $8, million chiqish tokeniga $40 etib',
  '(1 mln token uchun $0,15) hamda batch rejimida $4/$20 narxida, $1,50/$7,50',
  '($8,90 va $3,22), holbuki',
  'narxi 5$, 10$ yoki 20$/oy',
  'bitta $5 kofe',
];
for (const text of prices) {
  test(`narx: ${text}`, async () => {
    assert.equal((await renderMarkdown(text)).html, `<p>${text}</p>`);
    assert.equal(getExcerpt(text), text);
  });
}

test('jadvaldagi narx va narx ichidagi qalin matn', async () => {
  const { html } = await renderMarkdown('| A | B |\n| - | - |\n| $4,00 / $20,00 | $5 **qalin** $6 |');
  assert.match(html, /<td>\$4,00 \/ \$20,00<\/td>/);
  assert.match(html, /<td>\$5 <strong>qalin<\/strong> \$6<\/td>/);
});

const formulas = ['$x$', '$1/\\sqrt{N}$', '$7 \\times 30{,}8 = 215{,}4$ mln', '$Y$, $T$', '$$a$$', 'narxi $5, formula $x$', '$a +\nb$', '$$\nx = 5\n$$'];
for (const text of formulas) {
  test(`formula: ${text}`, async () => assert.match((await renderMarkdown(text)).html, /class="katex/));
}
test('narx va formula bir qatorda', async () => {
  const { html } = await renderMarkdown('narxi $5/$10, formula $x$');
  assert.match(html, /^<p>narxi \$5\/\$10, formula <span class="katex/);
});
test('kod ichidagi $ o\'zgarmaydi', async () => assert.equal((await renderMarkdown('`$HOME` va `$PATH`')).html, '<p><code>$HOME</code> va <code>$PATH</code></p>'));

const long = 'Uzun paragraf. '.repeat(20).trim();
test('tepaga chiqqan rasm matn boshida takrorlanmaydi', async () => {
  const markdown = `> Manba\n\n![a](../images/a.webp)\n\n${long}\n\n![b](../images/b.webp)`;
  assert.equal(getLeadImage(markdown), '/images/a.webp');
  const { html } = await renderMarkdown(markdown, '/images/a.webp');
  assert.doesNotMatch(html, /a\.webp/);
  assert.match(html, /b\.webp/);
  assert.match((await renderMarkdown(markdown, '/images/boshqa.webp')).html, /a\.webp/);
  assert.match((await renderMarkdown(markdown)).html, /a\.webp/);
});
test('matn o‘rtasidagi rasm tepaga chiqmaydi', () => {
  assert.equal(getLeadImage(`${long}\n\n![a](a.webp)`), null);
  assert.equal(getLeadImage('![a](a.webp) va matn'), null);
});
test('bosh harf faqat uzun birinchi paragrafda', async () => {
  assert.match((await renderMarkdown(long)).html, /^<p class="drop-cap">/);
  for (const text of ['Qisqa.', `## Sarlavha\n\n${long}`]) assert.doesNotMatch((await renderMarkdown(text)).html, /drop-cap/);
});
test('tavsifdagi Markdown belgilari', () => assert.equal(stripMarkdown('*Narx* **0 va 1**: $5 va 10%'), 'Narx 0 va 1: $5 va 10%'));
