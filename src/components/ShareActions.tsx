"use client";

import { useEffect, useState } from "react";
import { CopyIcon, ShareIcon, WhatsAppIcon } from "./Icons";

type Props = {
  title: string;
  text: string;
};

export function ShareActions({ title, text }: Props) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const fullMessage = `${text}${url || ""}`;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const message = `${text}${shareUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: message });
        return;
      } catch {
        // User cancelled or share failed; fall through to WhatsApp.
      }
    }
    const wa = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-mossDeep px-5 py-3.5 text-sm font-semibold text-rice transition hover:bg-[#43503f] focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
      >
        <ShareIcon className="h-5 w-5" />
        Compartir invitación
      </button>
      <div className="grid grid-cols-2 gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] border border-clay/35 bg-white/45 px-4 py-3 text-sm font-medium text-ink transition hover:bg-white/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] border border-clay/35 bg-white/45 px-4 py-3 text-sm font-medium text-ink transition hover:bg-white/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
        >
          <CopyIcon className="h-4 w-4" />
          {copied ? "¡Enlace copiado!" : "Copiar enlace"}
        </button>
      </div>
      <p className="text-center text-[13px] text-inkSoft" aria-live="polite">
        {copied ? "El enlace quedó copiado en tu portapapeles." : "Puedes compartirlo por WhatsApp o copiar el enlace."}
      </p>
    </div>
  );
}
