// kamalovic.uz'dagi logo uslubida: lucide "Terminal" ikonkasi va Kamalovic.blog
export default function Logo() {
  return (
    <>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 shrink-0">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" x2="20" y1="19" y2="19" />
      </svg>
      <span>Kamalovic</span>
      <span className="text-blue-500 in-[body:has(.post-hero)]:text-white">.blog</span>
    </>
  );
}
