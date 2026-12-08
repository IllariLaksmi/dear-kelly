"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CalendarIcon } from "./Icons";
import type { EsquelaConfig } from "@/config/esquela.config";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function formatICSDateUTC(date: Date) {
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function escapeICS(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function buildGoogleCalendarUrl(config: EsquelaConfig) {
  const start = new Date(config.misa.fechaISO);
  const end = new Date(start.getTime() + config.misa.duracionMinutos * 60 * 1000);
  const dates = `${formatICSDateUTC(start)}/${formatICSDateUTC(end)}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Misa en memoria de ${config.nombreCompleto}`,
    dates,
    details: config.mensajeFamiliar,
    location: `${config.misa.lugar}, ${config.misa.direccion}, ${config.misa.ciudad}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadICS(config: EsquelaConfig) {
  const start = new Date(config.misa.fechaISO);
  const end = new Date(start.getTime() + config.misa.duracionMinutos * 60 * 1000);
  const stamp = formatICSDateUTC(new Date());
  const uid = `${start.getTime()}-${config.nombreCompleto.replace(/\s+/g, "-").toLowerCase()}@dearkelly`;
  const description = escapeICS(config.mensajeFamiliar);
  const location = escapeICS(`${config.misa.lugar}, ${config.misa.direccion}, ${config.misa.ciudad}`);
  const summary = escapeICS(`Misa en memoria de ${config.nombreCompleto}`);

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//DearKelly//Esquela Digital//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${formatICSDateUTC(start)}`,
    `DTEND:${formatICSDateUTC(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "misa-en-memoria.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function CalendarActions({ config }: { config: EsquelaConfig }) {
  const [open, setOpen] = useState(false);
  const googleUrl = useMemo(() => buildGoogleCalendarUrl(config), [config]);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        (containerRef.current?.querySelector("button") as HTMLButtonElement | null)?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-mossSoft/40 bg-white/45 px-5 py-3.5 text-sm font-medium text-ink transition hover:bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
      >
        <CalendarIcon className="h-5 w-5" />
        Añadir al calendario
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Opciones de calendario"
          className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-[2px] bg-[#f6f4e6] p-1.5 shadow-[0_18px_35px_rgba(70,60,45,0.14)] ring-1 ring-mossSoft/25"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              downloadICS(config);
              setOpen(false);
            }}
            className="block w-full rounded-[2px] px-4 py-3 text-left text-sm text-ink transition hover:bg-[#e5ecd8] focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
          >
            Descargar archivo .ics
            <span className="mt-0.5 block text-xs text-inkSoft">Apple, Outlook, Android</span>
          </button>
          <a
            role="menuitem"
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block w-full rounded-[2px] px-4 py-3 text-left text-sm text-ink transition hover:bg-[#e5ecd8] focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
          >
            Abrir en Google Calendar
            <span className="mt-0.5 block text-xs text-inkSoft">Se abre en una pestaña nueva</span>
          </a>
        </div>
      )}
    </div>
  );
}
