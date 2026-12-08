import Image from "next/image";
import { esquelaConfig } from "@/config/esquela.config";
import { FloralDivider, FlowerIcon } from "@/components/Florals";
import { CalendarActions } from "@/components/CalendarActions";
import { ShareActions } from "@/components/ShareActions";
import { Condolencias } from "@/components/Condolencias";
import { MapPinIcon, ClockIcon } from "@/components/Icons";
import { PaperStack, Tape } from "@/components/Paper";

export default function Home() {
  const c = esquelaConfig;
  const mapHref = c.misa.googleMapsUrl;

  return (
    <main id="contenido" className="relative min-h-screen overflow-x-hidden bg-[#e4ead6]">
      <a
        href="#detalles-misa"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#edf2e0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-card"
      >
        Saltar al contenido
      </a>

      {/* Fondo de salvia y arcilla */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(175deg,#eef3e4_0%,#e3ecd6_30%,#dde6d3_52%,#e3d7c7_76%,#cfd9bc_100%)]"
        aria-hidden="true"
      />
      {/* Manchas de color: arcilla arriba, musgo abajo */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 55% 42% at 88% 4%, rgba(193,131,102,0.20), transparent 62%), radial-gradient(ellipse 48% 38% at 6% 80%, rgba(90,114,84,0.22), transparent 66%)",
        }}
      />
      {/* Imagen de selva muy desaturada, como recuerdo lejano */}
      <div className="pointer-events-none fixed inset-0 z-0 flex justify-center" aria-hidden="true">
        <div className="relative h-screen w-full max-w-[736px] sm:shadow-[0_0_90px_rgba(84,72,55,0.16)]">
          <Image
            src="/images/fondo-selva.jpg"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-top opacity-[0.42] grayscale-[0.1]"
            sizes="(max-width: 736px) 100vw, 736px"
          />
          <div className="absolute inset-0 bg-[#e6ecd8]/18" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(58,74,52,0.16))]" />
        </div>
      </div>
      {/* Grano de papel sobre toda la composición */}
      <div className="grain-overlay pointer-events-none fixed inset-0 z-40" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        {/* Hero / Encabezado */}
        <header className="animate-fade-rise pt-8 text-center sm:pt-12">
          <div className="mx-auto flex max-w-md flex-col items-center gap-3">
            <span className="h-px w-10 bg-mossSoft/50" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-mossDeep">
              {c.fraseEncabezado}
            </p>
          </div>

          <div className="mx-auto mt-10 flex justify-center">
            <div className="relative">
              {/* Enso: círculo incompleto, trazo imperfecto */}
              <svg
                className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 -rotate-12 sm:h-[390px] sm:w-[390px]"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="88"
                  stroke="#7C8770"
                  strokeOpacity="0.4"
                  strokeWidth="1.1"
                  strokeDasharray="470 90"
                  strokeLinecap="round"
                />
              </svg>

              {/* Lavado mineral detrás de la foto */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-[46%] blur-2xl sm:h-[360px] sm:w-[310px]"
                style={{
                  background:
                    "radial-gradient(circle at 45% 40%, rgba(124,135,112,0.22), rgba(168,117,92,0.2) 55%, transparent 72%)",
                }}
                aria-hidden="true"
              />

              {/* Flores prensadas: algunas quedan por encima de la foto, como si se hubieran apoyado sobre el papel */}
              <div className="pointer-events-none absolute -left-14 -top-8 z-20 h-28 w-28 -rotate-[15deg] sm:-left-16 sm:-top-10 sm:h-36 sm:w-36" aria-hidden="true">
                <Image src="/images/lirioblanco.png" alt="" fill className="object-contain drop-shadow-md" sizes="144px" />
              </div>
              <div className="pointer-events-none absolute left-4 -top-14 z-20 h-24 w-24 rotate-[30deg] opacity-90 sm:left-2 sm:-top-16 sm:h-28 sm:w-28" aria-hidden="true">
                <Image src="/images/hojanatural2.png" alt="" fill className="object-contain drop-shadow-md" sizes="112px" />
              </div>
              <div className="pointer-events-none absolute -right-14 -top-8 z-20 h-28 w-28 rotate-[18deg] sm:-right-16 sm:-top-10 sm:h-36 sm:w-36" aria-hidden="true">
                <Image src="/images/orquidea-blanca.png" alt="" fill className="object-contain drop-shadow-md" sizes="144px" />
              </div>
              <div className="pointer-events-none absolute -right-20 top-12 z-20 h-24 w-24 -rotate-[20deg] -scale-x-100 opacity-90 sm:-right-24 sm:top-14 sm:h-28 sm:w-28" aria-hidden="true">
                <Image src="/images/hojanatural.png" alt="" fill className="object-contain drop-shadow-md" sizes="112px" />
              </div>
              <div className="pointer-events-none absolute -right-12 -bottom-16 z-20 h-32 w-32 rotate-[170deg] sm:-right-16 sm:-bottom-20 sm:h-40 sm:w-40" aria-hidden="true">
                <Image src="/images/liriorosa2.png" alt="" fill className="object-contain drop-shadow-md" sizes="160px" />
              </div>
              <div className="pointer-events-none absolute left-8 -bottom-20 z-20 h-24 w-24 rotate-[145deg] opacity-90 sm:left-10 sm:-bottom-24 sm:h-28 sm:w-28" aria-hidden="true">
                <Image src="/images/hojanatural2.png" alt="" fill className="object-contain drop-shadow-md" sizes="112px" />
              </div>
              <div className="pointer-events-none absolute -bottom-12 -left-14 z-20 h-28 w-28 rotate-[12deg] sm:-bottom-16 sm:-left-16 sm:h-36 sm:w-36" aria-hidden="true">
                <Image src="/images/lirioblanco.png" alt="" fill className="object-contain drop-shadow-md" sizes="144px" />
              </div>
              <div className="pointer-events-none absolute -left-20 top-14 z-20 h-24 w-24 rotate-[35deg] -scale-x-100 opacity-90 sm:-left-24 sm:top-16 sm:h-28 sm:w-28" aria-hidden="true">
                <Image src="/images/hojanatural.png" alt="" fill className="object-contain drop-shadow-md" sizes="112px" />
              </div>

              {/* Foto en papel, con cinta japonesa */}
              <figure className="relative z-10 w-[228px] rounded-[2px] bg-[#faf6ec] p-2.5 pb-0 shadow-[0_22px_40px_rgba(70,60,45,0.22)] sm:w-[260px]">
                <Tape className="-top-3 left-1/2 z-20 h-5 w-24 -translate-x-1/2 -rotate-2" />
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e7ddcd]">
                  {c.fotoUrl ? (
                    <Image
                      src={c.fotoUrl}
                      alt={`Fotografía de ${c.nombreCompleto}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 208px, 240px"
                      priority
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-mossSoft/35 text-mossDeep">
                        <FlowerIcon className="h-9 w-9" />
                      </span>
                      <span className="font-serif text-lg leading-snug text-inkSoft">
                        Una vida que florece para siempre
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="pb-4 pt-4 text-center font-script text-xl leading-snug text-ink sm:text-2xl">
                  {c.leyendaFoto}
                </figcaption>
              </figure>
            </div>
          </div>

          <h1 className="relative z-30 mx-auto mt-9 inline-block max-w-xl -rotate-1 rounded-[2px] border border-clay/25 bg-[#f0dfd3] px-6 py-2.5 font-script text-5xl leading-[1.05] tracking-tight text-[#3b4838] shadow-[0_4px_16px_rgba(85,60,45,0.10)] sm:text-6xl">
            {c.nombreCompleto}
          </h1>

          <FloralDivider className="my-10" />

          <div className="mx-auto max-w-xl">
            <div className="rounded-[2px] border border-mossSoft/25 bg-[#eef3e4]/85 px-5 py-6 shadow-[0_12px_32px_rgba(55,68,48,0.08)] backdrop-blur-[2px] sm:px-7">
              <p className="text-left font-serif text-[18px] leading-[1.8] text-ink sm:text-[19px]">
                {c.mensajeFamiliar}
              </p>
            </div>
          </div>

          <nav aria-label="Ir a sección" className="mx-auto mt-8 w-full max-w-xl">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <li>
                <a href="#detalles-misa" className="btn-83">
                  <span className="btn-83-text">Misa</span>
                  <span className="btn-83-bg" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="#acciones" className="btn-83">
                  <span className="btn-83-text">Compartir</span>
                  <span className="btn-83-bg" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="#flores" className="btn-83">
                  <span className="btn-83-text">Flores</span>
                  <span className="btn-83-bg" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="#condolencias" className="btn-83">
                  <span className="btn-83-text">Recuerdos</span>
                  <span className="btn-83-bg" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </header>

        {/* Misa */}
        <section id="detalles-misa" tabIndex={-1} className="mt-14 scroll-mt-6 sm:mr-6" aria-labelledby="misa-titulo">
          <PaperStack tape="none" backingTilt={-0.4}>
            <div className="rounded-[2px] border border-mossSoft/30 bg-[#edf2e0]/95 p-6 text-ink shadow-[0_20px_45px_rgba(55,68,48,0.12)] sm:p-8">
              <div className="mb-6 flex items-start gap-4">
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-clay/35 bg-clay/10 text-clay">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-clayDeep">Santa misa</span>
                  <h2 id="misa-titulo" className="mt-2 font-serif text-2xl font-normal leading-tight text-[#38452f] sm:text-3xl">
                    Acompáñanos a honrar su vida
                  </h2>
                </div>
              </div>

              <div className="space-y-5 text-[15px] text-inkSoft">
                <div className="border-l-2 border-clay/60 pl-4">
                  <p className="font-serif text-lg text-ink">{c.misa.fechaTexto}</p>
                  <p className="mt-1 text-sm tracking-wide text-clayDeep">{c.misa.horaTexto}</p>
                </div>

                <div className="flex gap-3">
                  <span className="mt-0.5 text-mossDeep">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">{c.misa.lugar}</p>
                    <p className="mt-0.5">{c.misa.direccion}</p>
                    <p>{c.misa.ciudad}</p>
                  </div>
                </div>
              </div>

              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-mossDeep px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-rice transition hover:bg-[#43503f] focus:outline-none focus-visible:ring-2 focus-visible:ring-mossDeep/40"
              >
                <MapPinIcon className="h-4 w-4" />
                Cómo llegar
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <p className="mt-3 text-center text-[13px] text-inkSoft">
                Se abrirá en Google Maps para guiarte hasta el lugar.
              </p>
            </div>
          </PaperStack>
        </section>

        {/* Acciones rápidas */}
        <section id="acciones" tabIndex={-1} className="mt-10 scroll-mt-6 sm:ml-8" aria-labelledby="acciones-titulo">
          <PaperStack tape="none" backingTilt={0.35}>
            <div className="rounded-[2px] border border-clay/30 bg-[#f4e7dc]/95 p-6 text-ink shadow-[0_20px_45px_rgba(85,60,45,0.12)] sm:p-8">
              <h2 id="acciones-titulo" className="font-serif text-2xl font-normal leading-tight text-[#38452f] sm:text-3xl">
                Guarda la fecha y comparte
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-inkSoft">
                Para que puedas acompañarnos con facilidad y compartir esta invitación con quienes la quisieron.
              </p>
              <div className="mt-6 space-y-4">
                <CalendarActions config={c} />
                <div className="border-t border-mossSoft/30 pt-4">
                  <ShareActions title={`Celebrando la vida de ${c.nombreCompleto}`} text={c.textoCompartir} />
                </div>
              </div>
            </div>
          </PaperStack>
        </section>

        {/* Flores */}
        <section id="flores" tabIndex={-1} className="mt-10 scroll-mt-6 sm:mr-8" aria-labelledby="flores-titulo">
          <PaperStack tape="none" backingTilt={-0.3}>
            <div className="relative overflow-hidden rounded-[2px] border border-leaf/40 bg-[#e9f1d6]/95 p-6 text-ink shadow-[0_20px_45px_rgba(55,68,48,0.12)] sm:p-8">
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 text-mossDeep/15" aria-hidden="true">
                <FlowerIcon className="h-full w-full" />
              </div>
              <div className="relative">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-[2px] border border-mossSoft/40 bg-mossSoft/15 text-mossDeep">
                    <FlowerIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-clayDeep">Un gesto de amor</span>
                    <h2 id="flores-titulo" className="mt-2 font-serif text-2xl font-normal leading-tight text-[#38452f]">
                      {c.flores.titulo}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-inkSoft">{c.flores.descripcion}</p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-inkSoft" aria-hidden="true">
                  Orquídeas · Heliconias · Hojas tropicales
                </p>
              </div>
            </div>
          </PaperStack>
        </section>

        <FloralDivider className="my-12" />

        {/* Condolencias */}
        <section id="condolencias" tabIndex={-1} className="scroll-mt-6 sm:ml-4" aria-labelledby="condolencias-titulo">
          <PaperStack tape="none" backingTilt={0.45}>
            <div className="rounded-[2px] border border-clay/30 bg-[#f4e7dc]/95 p-6 text-ink shadow-[0_20px_45px_rgba(85,60,45,0.12)] sm:p-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-clayDeep">Libro de recuerdos</span>
              <h2 id="condolencias-titulo" className="mt-2 font-serif text-3xl font-normal leading-tight text-[#38452f]">
                Deja un mensaje de cariño
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-inkSoft">
                Tus palabras y recuerdos son un abrazo para nuestra familia y una forma hermosa de mantener viva su luz.
              </p>
              <div className="mt-6">
                <Condolencias iniciales={c.condolenciasIniciales} />
              </div>
            </div>
          </PaperStack>
        </section>

        <footer className="mt-14 border-t border-mossSoft/30 pb-4 pt-8 text-center">
          <div className="mx-auto mb-4 flex justify-center">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mossSoft/35 text-mossDeep">
              <FlowerIcon className="h-6 w-6" />
            </span>
          </div>
          <p className="font-script text-4xl text-mossDeep">Gracias por acompañarnos</p>
          <div className="mx-auto mt-5 max-w-sm rounded-[2px] border border-mossSoft/30 bg-[#f5ebdf]/85 px-5 py-4">
            <p className="text-sm leading-relaxed text-inkSoft">
              Tu presencia, tus oraciones y tus recuerdos honran la vida de {c.nombreCompleto.split(" ")[0]} y nos llenan de consuelo.
            </p>
          </div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-inkSoft">
            Hecho con amor para celebrar una vida inolvidable.
          </p>
        </footer>
      </div>
    </main>
  );
}
