// Post matni: sayt sahifasida ham, admin paneldagi jonli ko'rinishda ham bir xil stil bilan chiqadi
export default function PostBody({ html }: { html: string }) {
  return (
    <div
      className="prose prose-lg prose-invert prose-slate max-w-none break-words font-serif text-prose sm:text-xl sm:leading-[1.6] prose-headings:font-headline prose-headings:font-extrabold prose-headings:tracking-tight prose-h2:text-[28px] prose-h2:leading-[1.15] prose-h3:text-[22px] prose-h3:leading-tight prose-a:font-normal prose-a:decoration-violet prose-a:decoration-1 prose-a:underline-offset-4 hover:prose-a:decoration-2 prose-blockquote:border-violet prose-img:mx-auto"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
