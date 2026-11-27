import { BotonAleatorio } from '@/components/BotonAleatorio';
import { BotonEscucharVivo } from '@/components/BotonEscucharVivo';
import { BotonVerFavoritos } from '@/components/BotonVerFavoritos';
import { DirectorioEstaciones } from '@/components/DirectorioEstaciones';
import { FavoritosContador } from '@/components/FavoritosContador';
import { Icono } from '@/components/Iconos';
import { PlayerBar } from '@/components/PlayerBar';
import { PlayerEnVivo } from '@/components/PlayerEnVivo';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/config/site';
import { FiltrosProvider } from '@/context/FiltrosContext';
import emisorasJson from '@/data/emisoras.json';
import type { Emisora } from '@/types/emisora';

const emisoras: Emisora[] = emisorasJson satisfies Emisora[];

const emisoraDestacada: Emisora =
  emisoras.find((emisora) => emisora.slug === 'grupo-digital-retroland') ?? emisoras[0];

const anio = new Date().getFullYear();

const jsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BroadcastService',
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      areaServed: 'MX',
      inLanguage: 'es-MX',
      url: SITE_URL,
    },
    {
      '@type': 'ItemList',
      name: `Emisoras ${SITE_NAME}`,
      numberOfItems: emisoras.length,
      itemListElement: emisoras.map((emisora, indice) => ({
        '@type': 'ListItem',
        position: indice + 1,
        name: emisora.nombre,
        url: `${SITE_URL}#emisora-${emisora.slug}`,
      })),
    },
  ],
};

export default function PaginaInicio() {
  return (
    <FiltrosProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="sticky top-0 z-40 border-b border-white/[.05] bg-[#0a0a0a]/90 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 md:flex-nowrap md:gap-4 md:px-8">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 shadow-lg shadow-red-600/20">
              <Icono nombre="radio" size={20} className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-lg font-black tracking-tight uppercase sm:text-xl">
                SINTONIA TOTAL
              </div>
              <div className="truncate text-[8px] font-bold tracking-[.25em] text-zinc-500">
                SIENTE LA FRECUENCIA
              </div>
            </div>
          </a>

          <div className="no-scrollbar order-3 w-full min-w-0 overflow-x-auto whitespace-nowrap md:order-none md:w-auto md:overflow-visible">
            <div className="flex flex-nowrap items-center gap-6 text-sm font-medium text-zinc-400 md:gap-8">
              <a href="#inicio" className="flex min-h-10 shrink-0 items-center px-1 text-white transition">
                Inicio
              </a>
              <a href="#estaciones" className="flex min-h-10 shrink-0 items-center transition hover:text-white">
                Estaciones
              </a>
              <a
                href="#favoritos"
                className="flex min-h-10 shrink-0 items-center gap-2 transition hover:text-white"
              >
                Favoritos <FavoritosContador variante="header" />
              </a>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-red-500/20 bg-red-500/[.08] px-3 py-1.5 text-[10px] font-bold tracking-wider text-red-400 sm:flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              EN VIVO
            </span>
            <BotonEscucharVivo variante="icono" emisora={emisoraDestacada} />
          </div>
        </nav>
      </header>

      <main id="inicio" className="mx-auto scroll-mt-18 w-full max-w-7xl px-4 pb-40 pt-10 md:pt-15 md:px-8">
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-50">
          <div className="min-w-0">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-red-600" />
              <span className="text-xs font-bold uppercase tracking-[.2em] text-red-400">
                TU MÚSICA, SIN FRONTERAS
              </span>
            </div>

            <h1 className="text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[80px]">
              La radio.
              <br />
              <span className="red-text">Sin límites.</span>
            </h1>

            <p className="mt-6 max-w-lg text-xs sm:text-base leading-relaxed text-zinc-400">
              Tus estaciones favoritas, en un solo lugar. Descubre nuevos sonidos, conecta con tu
              música y lleva el ritmo contigo.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-4">
              <BotonEscucharVivo variante="hero" emisora={emisoraDestacada} />
              <a
                href="#estaciones"
                className="flex items-center justify-center gap-2 sm:gap-8 rounded-[10px] sm:rounded-[12px] border border-white/10 bg-[#0f0f0f] px-4 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-[15px] font-bold text-white transition hover:border-white/20 hover:bg-white/5"
              >
                <span>Explorar radios</span>
                <Icono
                  nombre="chevron-right"
                  size={20}
                  className="h-4 w-4 sm:h-5 sm:w-5 text-white shrink-0"
                />
              </a>
            </div>
            <div className="mt-12 flex items-center justify-between sm:justify-start gap-2 sm:gap-8 text-[11px] sm:text-xs font-medium text-zinc-500">
            <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <Icono nombre="check" size={16} className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-zinc-400" />
              <span>Radio en directo</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <Icono nombre="heart" size={16} className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-red-500" />
              <span>Tus favoritos</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <Icono nombre="headphones" size={16} className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-zinc-400" />
              <span>En cualquier dispositivo</span>
            </div>
          </div>
          </div>

          <PlayerEnVivo />
        </section>

        <DirectorioEstaciones emisoras={emisoras} consulta="" />

        <section id="favoritos" className="mt-24 scroll-mt-28">
          <div className="glass-dark relative overflow-hidden rounded-[32px] border border-white/[.04] p-8 sm:p-14">
            <div className="pointer-events-none absolute -right-20 top-0 h-full w-1/2 bg-gradient-to-l from-red-900/10 to-transparent" />

            <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-[2px] w-6 bg-red-600" />
                  <span className="text-[10px] font-bold uppercase tracking-[.2em] text-red-500">
                    TU COLECCIÓN PERSONAL
                  </span>
                </div>
                <h2 className="text-3xl font-black leading-tight sm:text-5xl">
                  Tu música.
                  <br />
                  <span className="red-text">Tus reglas.</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-zinc-400">
                  Guarda las emisoras que te mueven y vuelve a ellas cuando quieras. Tus favoritos se
                  quedan en este dispositivo.
                </p>
                <BotonVerFavoritos />
              </div>

              <div className="relative mx-auto w-full max-w-[230px] self-center lg:self-auto">
                <div className="absolute inset-0 -translate-x-4 translate-y-2 -rotate-[12deg] rounded-2xl border border-[#3a1111] bg-[#120505] shadow-2xl" />
                <div className="absolute inset-0 translate-x-5 translate-y-1 rotate-[10deg] rounded-2xl border border-[#3a1111] bg-[#120505] shadow-2xl" />
                <div className="relative flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-[#6b2020] bg-gradient-to-b from-[#4a1010] to-[#1c0606] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)]">
                  <Icono
                    nombre="heart"
                    size={56}
                    fill="currentColor"
                    className="h-14 w-14 fill-[#ff5252] text-[#ff6b6b] drop-shadow-[0_0_15px_rgba(255,82,82,0.4)]"
                  />
                  <div className="mt-3 flex flex-col items-center gap-2">
                    <FavoritosContador variante="coleccion" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex flex-col items-center justify-between rounded-2xl border border-white/5 bg-[#0a0a0a] p-6 sm:flex-row sm:px-8">
            <div className="mb-4 flex items-center gap-4 sm:mb-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
                <Icono nombre="radio" size={20} className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Dale play a tu momento.</h3>
                <p className="text-xs text-zinc-500">Encuentra el sonido que va contigo.</p>
              </div>
            </div>
            <BotonAleatorio />
          </div>
        </section>

        <footer className="mt-16 flex flex-col items-center justify-between border-t border-white/[.05] pt-8 text-xs text-zinc-600 sm:flex-row">
          <div className="mb-4 flex items-center gap-2 sm:mb-0">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-red-600">
              <Icono nombre="radio" size={12} className="h-3 w-3 text-white" />
            </div>
            <span className="font-bold text-white">SINTONIA TOTAL</span>
            <span className="text-[8px] uppercase tracking-widest">Siente la frecuencia</span>
          </div>
          <p>Desarrollado por <a href="http://orns.me">orns.me</a></p>
          <p className="mt-4 sm:mt-0">
            © {anio} SINTONIA TOTAL. Hecho para amantes de la música.
          </p>
        </footer>
      </main>

      <PlayerBar />
    </FiltrosProvider>
  );
}
