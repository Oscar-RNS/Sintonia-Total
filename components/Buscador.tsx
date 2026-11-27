'use client';

import { Icono } from '@/components/Iconos';
import { useFiltros } from '@/context/FiltrosContext';

export function Buscador() {
  const { consulta, setConsulta } = useFiltros();

  return (
    <label className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 lg:w-64">
      <Icono nombre="search" size={16} className="h-4 w-4 shrink-0 text-zinc-500" />
      <input
        type="search"
        value={consulta}
        onChange={(evento) => setConsulta(evento.target.value)}
        placeholder="Busca por nombre, género o ciudad..."
        aria-label="Buscar emisoras por nombre, género o ciudad"
        className="min-w-0 w-full bg-transparent text-base text-white outline-none placeholder:text-zinc-600"
      />
    </label>
  );
}
