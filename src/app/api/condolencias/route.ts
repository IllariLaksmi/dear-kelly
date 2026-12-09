import { NextResponse } from "next/server";
import { readCondolencias, saveCondolencia } from "@/lib/condolencias";
import type { CondolenciaItem } from "@/lib/condolencias";

function sanitize(input: unknown, max: number) {
  return String(input ?? "")
    .trim()
    .slice(0, max);
}

export async function GET() {
  const result = await readCondolencias();
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status }
    );
  }
  return NextResponse.json({ ok: true, storage: "upstash", items: result.items });
}

export async function POST(request: Request) {
  let body: { nombre?: string; mensaje?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cuerpo inválido." }, { status: 400 });
  }

  const nombre = sanitize(body.nombre, 60);
  const mensaje = sanitize(body.mensaje, 600);

  if (!nombre || !mensaje) {
    return NextResponse.json(
      { ok: false, error: "Por favor escribe tu nombre y un mensaje." },
      { status: 400 }
    );
  }

  const item: CondolenciaItem = {
    nombre,
    mensaje,
    fecha: new Date().toISOString().slice(0, 10),
  };

  const result = await saveCondolencia(item);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status }
    );
  }
  return NextResponse.json({ ok: true, storage: "upstash", item });
}
