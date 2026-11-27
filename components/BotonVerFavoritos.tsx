'use client';

import { Icono } from '@/components/Iconos';
import { useFiltros } from '@/context/FiltrosContext';

export function BotonVerFavoritos() {
  const { verFavoritos } = useFiltros();

  return (
    <button
      type="button"
      onClick={verFavoritos}
      className="mt-8 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
    >
      Ver mis favoritos
      <Icono nombre="chevron-right" size={16} className="h-4 w-4" />
    </button>
  );
}
