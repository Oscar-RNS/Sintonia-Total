'use client';

import type { PaginadorProps } from '@/types/emisora';

export function Paginador({ paginaActual, totalPaginas, onCambiarPagina }: PaginadorProps) {
  const paginas = Array.from({ length: totalPaginas }, (_, indice) => indice + 1);

  const cambiarPagina = (pagina: number) => {
    if (pagina < 1 || pagina > totalPaginas || pagina === paginaActual) return;
    onCambiarPagina(pagina);
    if (typeof document !== 'undefined') {
      document.getElementById('estaciones')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav aria-label="Paginación de estaciones" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual - 1)}
        disabled={paginaActual <= 1}
        aria-label="Página anterior"
        className="h-10 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Anterior
      </button>

      {paginas.map((pagina) => (
        <button
          key={pagina}
          type="button"
          onClick={() => cambiarPagina(pagina)}
          aria-label={`Ir a la página ${pagina}`}
          aria-current={pagina === paginaActual ? 'page' : undefined}
          className={`h-10 w-10 rounded-xl border text-xs font-semibold transition ${
            pagina === paginaActual
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-white/10 text-zinc-400 hover:bg-white/5'
          }`}
        >
          {pagina}
        </button>
      ))}

      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual + 1)}
        disabled={paginaActual >= totalPaginas}
        aria-label="Página siguiente"
        className="h-10 rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Siguiente
      </button>
    </nav>
  );
}
