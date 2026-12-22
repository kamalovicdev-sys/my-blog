"use client";
import { CircleAlert, CircleCheck, LoaderCircle, X } from "lucide-react";

export type Notice = { kind: "info" | "success" | "error"; text: string; link?: { href: string; label: string } };

const NOTICE_STYLES = {
  info: { icon: LoaderCircle, className: "text-gray-400 animate-spin" },
  success: { icon: CircleCheck, className: "text-green-400" },
  error: { icon: CircleAlert, className: "text-red-400" },
};

// Ekran pastidagi xabar: post va mavzular muharriri ishlatadi
export default function Toast({ notice, onClose }: { notice: Notice; onClose: () => void }) {
  const { icon: Icon, className } = NOTICE_STYLES[notice.kind];
  return (
    <div
      role={notice.kind === "error" ? "alert" : "status"}
      className="fixed bottom-4 left-1/2 z-[60] flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-start gap-3 rounded-xl border border-gray-700 bg-surface py-3 pl-4 pr-2 text-sm shadow-2xl shadow-black/50"
    >
      <Icon className={`mt-0.5 size-4 shrink-0 ${className}`} />
      <p className="min-w-0 text-gray-200">
        {notice.text}
        {notice.link && (
          <a href={notice.link.href} target="_blank" rel="noopener noreferrer" className="ml-2 font-semibold text-white underline underline-offset-2">
            {notice.link.label}
          </a>
        )}
      </p>
      <button onClick={onClose} aria-label="Dismiss" className="rounded p-0.5 text-gray-500 hover:text-white">
        <X className="size-4" />
      </button>
    </div>
  );
}
