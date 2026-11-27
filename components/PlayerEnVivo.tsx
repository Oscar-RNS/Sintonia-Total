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
    /* Contenedor responsivo del reproductor */
    <div className="block relative min-w-0 w-full max-w-md md:max-w-[380px] 2xl:max-w-[500px] mx-auto md:mt-0">
      <div
        className="glass relative overflow-hidden rounded-[22px] md:rounded-[24px] 2xl:rounded-[30px] p-3 2xl:p-4"
        style={{ background: 'rgba(20,20,20,.6)', borderColor: 'rgba(255,255,255,.06)' }}
      >
        {/* Header: más compacto en móvil */}
        <div className="flex items-center justify-between px-2 py-1 md:px-3 md:py-1.5 2xl:px-4 2xl:py-3">
          <span className="flex items-center gap-1.5 md:gap-2 rounded border border-red-500/20 bg-red-500/10 px-2 py-0.5 md:px-2.5 2xl:px-3 2xl:py-1 text-[9px] md:text-[10px] font-bold tracking-wider text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> PLAYER EN VIVO
          </span>
          <span className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-bold tracking-wider text-zinc-500">
            ON AIR <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          </span>
        </div>

        {/* Contenedor principal: En móvil es horizontal (flex-row) y en desktop vertical (md:block) */}
        <div className="mt-2 md:mt-0 flex flex-row md:block items-center gap-3 md:gap-0">
          {/* Caja del disco/logo: Cuadrada y compacta en móvil (h-24 w-24), panorámica en laptop, grande en monitor */}
          <div
            className="relative flex h-24 w-24 shrink-0 md:w-full md:h-40 2xl:h-auto 2xl:aspect-[1.3/1] items-center justify-center overflow-hidden rounded-xl md:rounded-2xl bg-gradient-to-br from-[#1a0a0a] to-[#050505]"
            style={{ background: emisoraActual?.color ?? undefined }}
          >
            <div className="absolute z-0 h-20 w-20 md:h-36 md:w-36 2xl:h-64 2xl:w-64 rounded-full border border-red-500/10" />
            <div className="absolute z-0 h-16 w-16 md:h-28 md:w-28 2xl:h-48 2xl:w-48 rounded-full border border-red-500/15" />
            <div className="hidden md:block absolute z-0 h-20 w-20 2xl:h-32 2xl:w-32 rounded-full border border-red-500/20" />

            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <div className="relative flex h-12 w-12 md:h-16 md:w-16 2xl:h-24 2xl:w-24 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black/40 shadow-2xl backdrop-blur-md">
                {imagenFallida ? (
                  <Icono nombre="radio" size={24} className="text-red-500 md:w-8 md:h-8" />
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

            {/* Ecualizador: oculto en el cuadro pequeño de móvil para no tapar el logo, visible desde md */}
            <div
              className={`visualizer hidden md:flex absolute bottom-1.5 2xl:bottom-2 z-20 ${reproduciendo ? '' : 'paused'}`}
              aria-label="Audio reproduciéndose"
            >
              {INDICES.map((indice) => (
                <span key={indice} style={estiloBarra(indice)} />
              ))}
            </div>
          </div>

          {/* Info y controles */}
          <div className="min-w-0 flex-1 px-1 py-1 md:px-4 md:py-3 2xl:px-5 2xl:py-5">
            <p className="hidden md:block mb-0.5 2xl:mb-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              ESTÁS ESCUCHANDO
            </p>
            <div className="flex min-w-0 items-center md:items-start justify-between gap-2 md:gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-base md:text-lg 2xl:text-2xl font-bold">{nombre}</h2>
                <p className="truncate text-xs 2xl:text-sm text-zinc-400">{eslogan}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (emisoraActual !== null) toggleFavorita(emisoraActual.id);
                }}
                aria-label={favorita ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                aria-pressed={favorita}
                className="flex h-8 w-8 2xl:h-10 2xl:w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition hover:text-red-500"
              >
                <Icono
                  nombre="heart"
                  size={15}
                  fill={favorita ? 'currentColor' : 'none'}
                  className={favorita ? 'text-red-500' : undefined}
                />
              </button>
            </div>

            {/* Estado: compacto en móvil */}
            <div className="mt-1.5 md:mt-2.5 2xl:mt-6 flex items-center justify-between">
              <span className="flex items-center gap-1.5 md:gap-2 text-[11px] md:text-xs font-medium text-zinc-500 transition-colors duration-300">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${colorEstado}`}
                />
                <span className="truncate">{estado}</span>
              </span>
              <div className="flex h-3 2xl:h-4 items-end gap-1">
                <span className="h-1.5 w-1 rounded-full bg-red-500" />
                <span className="h-3 2xl:h-4 w-1 rounded-full bg-red-500" />
                <span className="h-2 2xl:h-3 w-1 rounded-full bg-red-500" />
              </div>
            </div>

            {errorAudio !== null && (
              <p className="mt-1.5 text-[11px] text-red-400" role="status">
                {errorAudio}
              </p>
            )}

            {/* Controles de Play y Volumen */}
            <div className="mt-2.5 md:mt-3 2xl:mt-5 flex items-center gap-3 md:gap-4">
              <button
                type="button"
                onClick={() => togglePlay()}
                aria-label={reproduciendo ? 'Pausar' : 'Escuchar en vivo'}
                className="flex h-9 w-9 md:h-10 md:w-10 2xl:h-12 2xl:w-12 shrink-0 items-center justify-center rounded-full bg-[#e32832] text-white shadow-lg shadow-red-600/20 transition hover:scale-105 hover:bg-red-500"
              >
                <Icono
                  nombre={reproduciendo ? 'pause' : 'play'}
                  size={16}
                  fill="currentColor"
                  className={reproduciendo ? undefined : 'ml-0.5'}
                />
              </button>
              <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-3">
                <Icono nombre="headphones" size={14} className="shrink-0 text-zinc-400" />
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
      </div>

      {/* Tarjeta flotante: solo visible en monitores grandes (2xl) */}
      <div className="glass-dark hidden 2xl:flex items-center gap-3 rounded-xl p-3 shadow-xl 2xl:absolute 2xl:-bottom-8 2xl:left-4">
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