'use client';

import { Icono } from '@/components/Iconos';
import { usePlayer } from '@/context/PlayerContext';

export function BotonAleatorio() {
  const { aleatorio } = usePlayer();

  return (
    <button
      type="button"
      onClick={aleatorio}
      className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-800 to-red-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(239,68,68,0.5)]"
    >
      <Icono
        nombre="play"
        size={16}
        fill="currentColor"
        className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
      />
      Sorpréndeme <span className="mx-1 text-red-200">|</span>{' '}
      <span className="px-1.5 py-0.5 text-[10px] tracking-wider text-red-100">ALEATORIO</span>
    </button>
  );
}
