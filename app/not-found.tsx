import { Icono } from '@/components/Iconos';

export const dynamic = 'force-static';

export default function NoEncontrado() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 py-20 text-center font-sans text-white">
      <span className="mb-8 flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/[.08] px-4 py-2 text-[10px] font-bold tracking-[.2em] text-red-400">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        SINTONIA TOTAL
      </span>

      <h1 className="red-text text-[72px] font-black leading-none tracking-tight sm:text-[110px]">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Se perdió la señal</h2>

      <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400">
        La página que buscas no está en nuestro dial. Vuelve a sintonizar y encuentra la radio que
        sí está en vivo.
      </p>

      <a
        href="/#estaciones"
        className="mt-10 flex items-center justify-center gap-3 rounded-[12px] bg-gradient-to-r from-red-600 to-red-700 px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-red-600/20 transition hover:from-red-500 hover:to-red-600"
      >
        Volver a las estaciones
        <Icono nombre="chevron-right" size={20} className="h-5 w-5 text-white" />
      </a>
    </main>
  );
}
