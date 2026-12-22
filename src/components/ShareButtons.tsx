"use client";
import { useState, useSyncExternalStore } from "react";

const subscribeNoop = () => () => {};

const buttonClass =
  "h-10 rounded-full border border-line-strong px-4 text-sm font-semibold leading-[2.4rem] text-prose transition hover:border-violet hover:text-white";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  // Telefon brauzerlarida tizimning o'z "Share" oynasi bor; server render paytida u yo'q deb hisoblanadi
  const canShare = useSyncExternalStore(subscribeNoop, () => typeof navigator.share === "function", () => false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { label: "Telegram", href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "X", href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
  ];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-12 pt-8 border-t border-line-strong">
      <h3 className="mb-4 font-headline text-lg font-extrabold">Share this post</h3>
      <div className="flex flex-wrap gap-2">
        {canShare && (
          <button onClick={() => navigator.share({ title, url })} className={buttonClass}>
            Share…
          </button>
        )}
        {links.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
            {label}
          </a>
        ))}
        <button onClick={handleCopy} className={buttonClass}>
          {copied ? "Copied!" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
