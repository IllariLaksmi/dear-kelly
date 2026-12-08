import { NextResponse } from "next/server";

export type CondolenciaItem = {
  nombre: string;
  mensaje: string;
  fecha: string;
};

const KEY = "dearkelly:condolencias";

function redisConfig(): { url: string; token: string } | null {
  // Acepta tanto la integración nueva de Upstash como la antigua Vercel KV.
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

function hasRedis() {
  return redisConfig() !== null;
}

async function upstashFetch<T>(command: unknown[]): Promise<T> {
  const config = redisConfig();
  if (!config) throw new Error("Redis no configurado");
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Upstash error ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

function sanitize(input: unknown, max: number) {
  return String(input ?? "")
    .trim()
    .slice(0, max);
}

export async function GET() {
  if (!hasRedis()) {
    return NextResponse.json(
      { ok: false, error: "El libro de condolencias no está disponible." },
      { status: 503 }
    );
  }
  try {
    // LRANGE returns newest-first if we LPUSH
    const data = await upstashFetch<{ result: string[] | null }>(["LRANGE", KEY, 0, 99]);
    const items: CondolenciaItem[] = (data.result || [])
      .map((raw) => {
        try {
          return JSON.parse(raw) as CondolenciaItem;
        } catch {
          return null;
        }
      })
      .filter((x): x is CondolenciaItem => Boolean(x && x.nombre && x.mensaje && x.fecha));
    return NextResponse.json({ ok: true, storage: "upstash", items });
  } catch (error) {
    console.error("Error leyendo condolencias:", error);
    return NextResponse.json(
      { ok: false, error: "No se pudieron cargar los mensajes." },
      { status: 502 }
    );
  }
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

  if (!hasRedis()) {
    return NextResponse.json(
      { ok: false, error: "El libro de condolencias no está disponible." },
      { status: 503 }
    );
  }

  try {
    await upstashFetch(["LPUSH", KEY, JSON.stringify(item)]);
    // keep list bounded
    await upstashFetch(["LTRIM", KEY, 0, 199]);
    return NextResponse.json({ ok: true, storage: "upstash", item });
  } catch (error) {
    console.error("Error guardando condolencia:", error);
    return NextResponse.json(
      { ok: false, error: "No se pudo guardar el mensaje. Inténtalo más tarde." },
      { status: 502 }
    );
  }
}
