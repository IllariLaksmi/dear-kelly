"use client";

import { useEffect, useState } from "react";
import { CandleIcon } from "./Florals";
import type { Condolencia } from "@/config/esquela.config";

type CondolenciaItem = Condolencia & { fecha: string };

const STORAGE_KEY = "dearkelly:condolencias";

function normalize(items: Condolencia[]): CondolenciaItem[] {
  return items.map((c) => ({
    nombre: c.nombre,
    mensaje: c.mensaje,
    fecha: c.fecha || new Date().toISOString().slice(0, 10),
  }));
}

function readLocal(): CondolenciaItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CondolenciaItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x) => x && x.nombre && x.mensaje && x.fecha);
  } catch {
    return [];
  }
}

function writeLocal(items: CondolenciaItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

function formatDate(isoDate: string) {
  const d = new Date(isoDate + "T00:00:00");
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
}

export function Condolencias({ iniciales }: { iniciales: Condolencia[] }) {
  const [items, setItems] = useState<CondolenciaItem[]>(() => normalize(iniciales));
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const local = readLocal();
      try {
        const res = await fetch("/api/condolencias", { cache: "no-store" });
        const data = (await res.json()) as { items?: CondolenciaItem[] };
        const remote = Array.isArray(data.items) ? data.items : [];
        if (cancelled) return;
        // Merge: remote (shared) + local-only entries, dedup by nombre+mensaje+fecha, newest first.
        const merged = [...remote, ...local, ...normalize(iniciales)];
        const seen = new Set<string>();
        const deduped: CondolenciaItem[] = [];
        for (const it of merged) {
          const k = `${it.nombre}||${it.mensaje}||${it.fecha}`;
          if (seen.has(k)) continue;
          seen.add(k);
          deduped.push(it);
        }
        deduped.sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));
        setItems(deduped);
      } catch {
        if (cancelled) return;
        const merged = [...local, ...normalize(iniciales)];
        merged.sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));
        setItems(merged);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [iniciales]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = nombre.trim();
    const m = mensaje.trim();
    if (!n || !m) {
      setStatus("error");
      setFeedback("Por favor escribe tu nombre y un mensaje.");
      return;
    }
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/condolencias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: n, mensaje: m }),
      });
      const data = (await res.json()) as { ok?: boolean; item?: CondolenciaItem; error?: string };
      if (!res.ok || !data.ok || !data.item) {
        throw new Error(data.error || "No se pudo guardar.");
      }
      const newItem = data.item;
      const next = [newItem, ...items];
      setItems(next);
      // Always keep a local copy as a friendly fallback.
      const local = readLocal();
      writeLocal([newItem, ...local].slice(0, 100));
      setNombre("");
      setMensaje("");
      setStatus("ok");
      setFeedback("Gracias por tu mensaje. Quedó guardado con mucho cariño.");
    } catch (err) {
      // Safe fallback: keep it locally so the message is not lost.
      const localItem: CondolenciaItem = {
        nombre: n,
        mensaje: m,
        fecha: new Date().toISOString().slice(0, 10),
      };
      const next = [localItem, ...items];
      setItems(next);
      const local = readLocal();
      writeLocal([localItem, ...local].slice(0, 100));
      setNombre("");
      setMensaje("");
      setStatus("ok");
      setFeedback("Tu mensaje se guardó en este dispositivo. Gracias por acompañarnos.");
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="rounded-[2px] border border-clay/30 bg-white/45 p-5 sm:p-6">
        <div className="space-y-4">
          <div>
            <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-ink">
              Tu nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              maxLength={60}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Escribe tu nombre"
              className="w-full rounded-[2px] border border-clay/30 bg-[#fbf8f1] px-4 py-3 text-sm text-ink placeholder:text-inkSoft outline-none transition focus:border-mossDeep/50 focus:ring-2 focus:ring-mossDeep/15"
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-ink">
              Mensaje o recuerdo
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              maxLength={600}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Comparte un recuerdo, una oración o unas palabras para la familia..."
              rows={4}
              className="w-full resize-y rounded-[2px] border border-clay/30 bg-[#fbf8f1] px-4 py-3 text-sm text-ink placeholder:text-inkSoft outline-none transition focus:border-mossDeep/50 focus:ring-2 focus:ring-mossDeep/15"
            />
            <div className="mt-1.5 flex justify-between text-[13px] text-inkSoft">
              <span>Con cariño y respeto.</span>
              <span>{mensaje.length}/600</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex w-full items-center justify-center rounded-[2px] bg-mossDeep px-5 py-3.5 text-sm font-semibold text-rice transition hover:bg-[#43503f] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/30"
          >
            {status === "loading" ? "Enviando..." : "Enviar mensaje"}
          </button>
          {feedback && (
            <p
              className={`text-sm ${status === "error" ? "text-clayDeep" : "text-mossDeep"}`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </p>
          )}
        </div>
      </form>

      <div className="space-y-4">
        <h3 className="font-serif text-xl font-normal text-[#38452f]">Mensajes de cariño</h3>
        {items.length === 0 ? (
          <p className="text-sm text-inkSoft">Aún no hay mensajes. Sé el primero en dejar un recuerdo.</p>
        ) : (
          <ul className="space-y-4">
            {items.map((item, idx) => (
              <li
                key={`${item.nombre}-${item.fecha}-${idx}`}
                className="rounded-[2px] border border-clay/25 bg-white/45 p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border border-clay/30 bg-clay/10 text-clay">
                    <CandleIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <p className="font-medium text-ink">{item.nombre}</p>
                      <span className="text-[13px] text-inkSoft">· {formatDate(item.fecha)}</span>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-inkSoft">
                      {item.mensaje}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
