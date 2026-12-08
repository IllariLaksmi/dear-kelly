# Esquela digital / invitación de misa (Next.js)

Aplicación web de una sola página (mobile-first) construida con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**. Es una invitación digital interactiva para una misa conmemorativa, con una estética luminosa, tropical y respetuosa.

## Características

- **Encabezado conmemorativo** con marco botánico, foto (o placeholder floral), nombre, fechas y mensaje familiar.
- **Detalles de la misa**: fecha, hora, lugar, dirección y botón **“Cómo llegar”** (Google Maps).
- **Acciones rápidas**:
  - **Añadir al calendario**: descarga un archivo `.ics` (compatible con Apple/Android/Outlook) y enlace a Google Calendar.
  - **Compartir**: usa la Web Share API en móvil, con respaldo a WhatsApp y botón de **Copiar enlace**.
- **Indicaciones sobre flores** (bloque configurable).
- **Libro de condolencias**:
  - Formulario (nombre + mensaje) con validación.
  - Persistencia **compatible con Vercel (serverless)** mediante Upstash Redis cuando está configurado.
  - Si no hay Redis configurado, funciona en modo seguro: la API responde sin fallar y el frontend guarda/muestra mensajes en `localStorage` junto con los mensajes iniciales.

## Requisitos

- Node.js 18+
- `pnpm` (el proyecto usa `pnpm-lock.yaml`)

## Editar el contenido

Todo el contenido editable está centralizado en:

- `src/config/esquela.config.ts`

Ahí puedes cambiar:

- `nombreCompleto`, `fechas`, `fraseEncabezado`, `mensajeFamiliar`
- `fotoUrl`: coloca la foto en `public/` (por ejemplo `public/foto.jpg`) y usa `"/foto.jpg"`. Si se deja vacío, se muestra un marco floral.
- `misa`: fecha/hora (incluye `fechaISO` para el calendario), lugar, dirección y `googleMapsUrl`.
- `flores`: título y descripción.
- `condolenciasIniciales`: mensajes de ejemplo.
- `textoCompartir`: texto base para WhatsApp/compartir.

> Nota sobre `fechaISO`: usa un ISO con zona horaria local, por ejemplo `2026-12-20T10:00:00-05:00`, para que el evento se cree a la hora correcta.

## Ejecutar en local

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Compilar (verificación)

```bash
pnpm build
```

## Desplegar en Vercel

1. Sube este repositorio a GitHub/GitLab/Bitbucket.
2. En [Vercel](https://vercel.com), crea un **New Project** e importa el repo.
3. Vercel detectará Next.js automáticamente. Asegúrate de que el comando de build sea `pnpm build` (o el predeterminado).
4. Despliega.

No se requiere configuración adicional para que la página funcione.

## (Opcional) Activar persistencia global del libro de condolencias con Upstash Redis

Por defecto, sin configuración, los mensajes nuevos se guardan en el navegador del visitante (`localStorage`) y la API responde de forma segura. Para que **todos** los visitantes vean los mismos mensajes:

1. En tu proyecto de Vercel, ve a **Storage** → crea/conecta una base **Upstash Redis** (integración de Vercel).
2. Al conectarla, Vercel añadirá estas variables de entorno al proyecto:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
3. Vuelve a desplegar (Redeploy) para que las variables tomen efecto.

La ruta API (`src/app/api/condolencias/route.ts`) detecta automáticamente estas variables y usa Upstash. Si no existen, no falla y el frontend usa el modo local.

## Estructura relevante

```text
src/
  app/
    api/condolencias/route.ts   # API serverless (Upstash opcional)
    globals.css                 # estilos globales / tema
    layout.tsx                  # fuentes y metadata
    page.tsx                    # página principal
  components/
    CalendarActions.tsx         # .ics + Google Calendar
    Condolencias.tsx            # libro de condolencias (cliente)
    Florals.tsx                 # SVGs botánicos
    Icons.tsx                   # iconos SVG
    ShareActions.tsx            # compartir / WhatsApp / copiar
  config/
    esquela.config.ts           # TODO el contenido editable
```

## Nota

Este proyecto no escribe archivos en disco en runtime (compatible con el entorno serverless de Vercel).
