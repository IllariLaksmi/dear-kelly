export type CondolenciaItem = {
  nombre: string;
  mensaje: string;
  fecha: string;
};

type CondolenciasResult =
  | { ok: true; items: CondolenciaItem[] }
  | { ok: false; status: 502 | 503; error: string };

const KEY = "dearkelly:condolencias";

function redisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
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

export async function readCondolencias(): Promise<CondolenciasResult> {
  if (!redisConfig()) {
    return {
      ok: false,
      status: 503,
      error: "El libro de condolencias no está disponible.",
    };
  }

  try {
    const data = await upstashFetch<{ result: string[] | null }>([
      "LRANGE",
      KEY,
      0,
      99,
    ]);
    const items: CondolenciaItem[] = (data.result || [])
      .map((raw) => {
        try {
          return JSON.parse(raw) as CondolenciaItem;
        } catch {
          return null;
        }
      })
      .filter(
        (item): item is CondolenciaItem =>
          Boolean(item && item.nombre && item.mensaje && item.fecha)
      );
    return { ok: true, items };
  } catch (error) {
    console.error("Error leyendo condolencias:", error);
    return {
      ok: false,
      status: 502,
      error: "No se pudieron cargar los mensajes.",
    };
  }
}

export async function saveCondolencia(
  item: CondolenciaItem
): Promise<{ ok: true } | { ok: false; status: 502 | 503; error: string }> {
  if (!redisConfig()) {
    return {
      ok: false,
      status: 503,
      error: "El libro de condolencias no está disponible.",
    };
  }

  try {
    await upstashFetch(["LPUSH", KEY, JSON.stringify(item)]);
    await upstashFetch(["LTRIM", KEY, 0, 199]);
    return { ok: true };
  } catch (error) {
    console.error("Error guardando condolencia:", error);
    return {
      ok: false,
      status: 502,
      error: "No se pudo guardar el mensaje. Inténtalo más tarde.",
    };
  }
}