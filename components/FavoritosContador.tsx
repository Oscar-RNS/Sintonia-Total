'use client';

import { usePlayer } from '@/context/PlayerContext';

export interface FavoritosContadorProps {
  variante: 'header' | 'coleccion';
}

export function FavoritosContador({ variante }: FavoritosContadorProps) {
  const { favoritos } = usePlayer();
  const total = favoritos.length;

  if (variante === 'coleccion') {
    return (
      <span
        aria-label={`${total} favoritos guardados`}
        className="flex flex-wrap items-baseline justify-center gap-3 text-center"
      >
        <span className="text-5xl font-bold red-text md:text-6xl">
          {String(total).padStart(2, '0')}
        </span>
        <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500">
          FAVORITOS GUARDADOS
        </span>
      </span>
    );
  }

  return (
    <span aria-label={`${total} favoritos`} className="text-sm font-bold text-red-400">
      {total}
    </span>
  );
}
