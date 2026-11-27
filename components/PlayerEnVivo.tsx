'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { Icono } from '@/components/Iconos';
import { usePlayer } from '@/context/PlayerContext';

type EstiloBarra = CSSProperties & Record<'--i', number>;

function estiloBarra(indice: number): EstiloBarra {
  return { '--i': indice };
}

const INDICES = Array.from({ length: 31 }, (_, indice) => indice);

export function PlayerEnVivo() {
  const {
    emisoraActual,
    reproduciendo,
    cargando,
    errorAudio,
    volumen,
    estado,
    togglePlay,
    setVolumen,
    esFavorita,
    toggleFavorita,
  } = usePlayer();

  const [imagenFallida, setImagenFallida] = useState(false);

  useEffect(() => setImagenFallida(false), [emisoraActual?.id]);

  const imagenEfectiva = emisoraActual?.logo?.trim()
    ? emisoraActual.logo
    : '/images/placeholder-emisora.svg';

  const nombre = emisoraActual?.nombre ?? 'Grupo Digital Retroland';
  const eslogan = emisoraActual?.eslogan ?? 'Cumbias y clásicos del norte';
  const favorita = emisoraActual !== null && esFavorita(emisoraActual.id);

  const colorEstado = reproduciendo
    ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
    : cargando
      ? 'bg-amber-400'
      : 'bg-zinc-600';

  return (
    <div className="relative min-w-0">
      <div
        className="glass relative overflow-hidden rounded-[30px] p-4"
        style={{ background: 'rgba(20,20,20,.6)', borderColor: 'rgba(255,255,255,.06)' }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <span className="flex items-center gap-2 rounded border border-red-500/20 bg-red-500/10 px-3 py-1 text-[10px] font-bold tracking-wider text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> PLAYER EN VIVO
          </span>
          <span className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-zinc-500">
            ON AIR <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          </span>
        </div>

        <div
          className="relative flex aspect-[1.3/1] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a0a0a] to-[#050505]"
          style={{ background: emisoraActual?.color ?? undefined }}
        >
          <div className="absolute z-0 h-64 w-64 rounded-full border border-red-500/10" />
          <div className="absolute z-0 h-48 w-48 rounded-full border border-red-500/15" />
          <div className="absolute z-0 h-32 w-32 rounded-full border border-red-500/20" />

          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black/40 shadow-2xl backdrop-blur-md">
              {imagenFallida ? (
                <Icono nombre="radio" size={40} className="text-red-500" />
              ) : (
                <img
                  src={imagenEfectiva}
                  alt={nombre}
                  className="h-full w-full object-cover"
                  key={emisoraActual?.id ?? 'emisora'}
                  onError={() => setImagenFallida(true)}
                />
              )}
            </div>
          </div>

          <div
            className={`visualizer absolute bottom-2 z-20 ${reproduciendo ? '' : 'paused'}`}
            aria-label="Audio reproduciéndose"
          >
            {INDICES.map((indice) => (
              <span key={indice} style={estiloBarra(indice)} />
            ))}
          </div>
        </div>

        <div className="px-5 py-5">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            ESTÁS ESCUCHANDO
          </p>
          <div className="flex min-w-0 items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-bold">{nombre}</h2>
              <p className="mt-1 truncate text-sm text-zinc-400">{eslogan}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (emisoraActual !== null) toggleFavorita(emisoraActual.id);
              }}
              aria-label={favorita ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              aria-pressed={favorita}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition hover:text-red-500"
            >
              <Icono
                nombre="heart"
                size={16}
                fill={favorita ? 'currentColor' : 'none'}
                className={favorita ? 'text-red-500' : undefined}
              />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-medium text-zinc-500 transition-colors duration-300">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${colorEstado}`}
              />
              <span>{estado}</span>
            </span>
            <div className="flex h-4 items-end gap-1">
              <span className="h-2 w-1 rounded-full bg-red-500" />
              <span className="h-4 w-1 rounded-full bg-red-500" />
              <span className="h-3 w-1 rounded-full bg-red-500" />
            </div>
          </div>

          {errorAudio !== null && (
            <p className="mt-3 text-xs text-red-400" role="status">
              {errorAudio}
            </p>
          )}

          <div className="mt-5 flex items-center gap-4">
            <button
              type="button"
              onClick={() => togglePlay()}
              aria-label={reproduciendo ? 'Pausar' : 'Escuchar en vivo'}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e32832] text-white shadow-lg shadow-red-600/20 transition hover:scale-105 hover:bg-red-500"
            >
              <Icono
                nombre={reproduciendo ? 'pause' : 'play'}
                size={20}
                fill="currentColor"
                className={reproduciendo ? undefined : 'ml-1'}
              />
            </button>
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Icono nombre="headphones" size={16} className="shrink-0 text-zinc-400" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volumen}
                onChange={(evento) => setVolumen(Number(evento.target.value))}
                aria-label="Volumen"
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-red-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-dark relative ml-4 mt-4 flex items-center gap-3 rounded-xl p-3 shadow-xl md:absolute md:-bottom-8 md:left-4 md:ml-0 md:mt-0">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/20">
          <Icono nombre="radio" size={16} className="text-red-500" />
        </div>
        <div>
          <p className="text-xs font-bold">Tu música, tu momento</p>
          <p className="text-[10px] text-zinc-500">Presiona play y disfruta</p>
        </div>
      </div>
    </div>
  );
}
