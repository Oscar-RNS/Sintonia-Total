'use client';

import { useEffect, useState } from 'react';
import { Icono } from '@/components/Iconos';
import { usePlayer } from '@/context/PlayerContext';
import emisorasJson from '@/data/emisoras.json';
import type { Emisora } from '@/types/emisora';

const EMISORAS: readonly Emisora[] = emisorasJson satisfies Emisora[];

export interface PlayerBarProps {
  onCerrar?: () => void;
}

export function PlayerBar({ onCerrar }: PlayerBarProps) {
  const {
    emisoraActual,
    reproduciendo,
    cargando,
    errorAudio,
    volumen,
    barraVisible,
    estado,
    togglePlay,
    setVolumen,
    cerrar,
  } = usePlayer();

  const [imagenFallida, setImagenFallida] = useState(false);

  useEffect(() => setImagenFallida(false), [emisoraActual?.id]);

  const imagenEfectiva = emisoraActual?.logo?.trim()
    ? emisoraActual.logo
    : '/images/placeholder-emisora.svg';

  if (!barraVisible) return null;

  const cambiarEmisora = (delta: number) => {
    if (EMISORAS.length === 0) return;
    const indice = emisoraActual === null
      ? -1
      : EMISORAS.findIndex((emisora) => emisora.id === emisoraActual.id);
    const base = indice < 0 ? 0 : indice;
    const destino = EMISORAS[(base + delta + EMISORAS.length) % EMISORAS.length];
    if (destino !== undefined) togglePlay(destino);
  };

  const cerrarBarra = () => {
    if (onCerrar !== undefined) {
      onCerrar();
      return;
    }
    cerrar();
  };

  const textoEstado = errorAudio ?? estado;
  const colorEstado = reproduciendo
    ? 'bg-green-500'
    : cargando || errorAudio !== null
      ? 'bg-amber-400'
      : 'bg-zinc-600';

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl">
      <div className="mx-auto flex min-w-0 max-w-[1400px] items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-red-500/20 bg-red-900/20 sm:h-10 sm:w-10">
            {imagenFallida ? (
              <Icono nombre="radio" size={16} className="text-red-500" />
            ) : (
              <img
                src={imagenEfectiva}
                alt={emisoraActual?.nombre ?? 'Grupo Digital Retroland'}
                className="h-full w-full object-cover"
                key={emisoraActual?.id ?? 'emisora'}
                onError={() => setImagenFallida(true)}
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white sm:text-sm">
              {emisoraActual?.nombre ?? 'Grupo Digital Retroland'}
            </p>
            <p className="flex items-center gap-1.5 truncate text-[10px] text-zinc-500">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${colorEstado}`} />
              <span className="truncate">{textoEstado}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-center gap-1 sm:gap-4">
          <button
            type="button"
            onClick={() => cambiarEmisora(-1)}
            aria-label="Emisora anterior"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <Icono nombre="skip-back" size={20} fill="currentColor" />
          </button>
          <button
            type="button"
            onClick={() => togglePlay()}
            aria-label={reproduciendo ? 'Pausar' : 'Reproducir'}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/20 transition hover:scale-105 hover:bg-red-500"
          >
            <Icono
              nombre={reproduciendo ? 'pause' : 'play'}
              size={20}
              fill="currentColor"
              className={reproduciendo ? undefined : 'ml-1'}
            />
          </button>
          <button
            type="button"
            onClick={() => cambiarEmisora(1)}
            aria-label="Emisora siguiente"
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <Icono nombre="skip-forward" size={20} fill="currentColor" />
          </button>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-3">
          <Icono nombre="volume-2" size={16} className="hidden text-zinc-400 sm:block" />
          <div className="flex h-10 w-12 items-center sm:w-auto">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volumen}
              onChange={(evento) => setVolumen(Number(evento.target.value))}
              aria-label="Volumen"
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-red-500 sm:w-24 md:w-32"
            />
          </div>
          <span className="hidden w-9 text-[10px] text-zinc-500 sm:inline">
            {Math.round(volumen * 100)}%
          </span>
          <button
            type="button"
            onClick={cerrarBarra}
            aria-label="Cerrar reproductor"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            <Icono nombre="x" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
