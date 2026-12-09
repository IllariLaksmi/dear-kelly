"use client";

import { useEffect, useState } from "react";
import { CopyIcon, ShareIcon, WhatsAppIcon } from "./Icons";

type Props = {
  title: string;
  text: string;
};

export function ShareActions({ title, text }: Props) {
  const [copied, setCopied] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [shareFeedback, setShareFeedback] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/whatsapp-preview.jpeg")
      .then((response) => {
        if (!response.ok) throw new Error("No se pudo cargar la imagen.");
        return response.blob();
      })
      .then((blob) => {
        if (!cancelled) {
          setImageFile(
            new File([blob], "whatsapp-preview.jpeg", {
              type: blob.type || "image/jpeg",
            })
          );
        }
      })
      .catch(() => {
        if (!cancelled) setImageFile(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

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

  const handleWhatsAppShare = async () => {
    setShareFeedback("");
    const message = `${text}${window.location.href}`;
    const shareData = imageFile
      ? { files: [imageFile], title, text: message }
      : null;

    if (
      shareData &&
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: shareData.files })
    ) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (!(error instanceof Error && error.name === "AbortError")) {
          setShareFeedback("No se pudo compartir la imagen. Puedes copiar el enlace para enviarlo.");
        }
      }
      return;
    }

    const wa = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
    setShareFeedback(
      imageFile
        ? "Este dispositivo no permite adjuntar la imagen; se abrirá WhatsApp con el enlace."
        : "No se pudo preparar la imagen; se abrirá WhatsApp con el enlace."
    );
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
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] border border-clay/35 bg-white/45 px-4 py-3 text-sm font-medium text-ink transition hover:bg-white/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp + imagen
        </button>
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
        {copied
          ? "El enlace quedó copiado en tu portapapeles."
          : shareFeedback || "En dispositivos compatibles puedes enviar también la imagen por WhatsApp."}
      </p>
    </div>
  );
}
