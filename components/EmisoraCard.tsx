'use client';

import { useState } from 'react';
import { Icono } from '@/components/Iconos';
import { SITE_URL, mensajeCompartirEmisora } from '@/config/site';
import { useFiltros } from '@/context/FiltrosContext';
import type { EmisoraCardProps } from '@/types/emisora';

export function EmisoraCard({
  emisora,
  esFavorita,
  estaSonando,
  onPlay,
  onToggleFavorita,
  idPrefix,
  oculto,
}: EmisoraCardProps) {
  const [imagenFallida, setImagenFallida] = useState(false);
  const { emisoraResaltada } = useFiltros();

  const resaltada = emisoraResaltada === emisora.slug;
  const ancla = idPrefix === undefined ? `emisora-${emisora.slug}` : `${idPrefix}-${emisora.slug}`;
  const senalDisponible = emisora.enVivo !== false;
  const ubicacion = [emisora.ciudad, emisora.frecuencia]
    .filter((valor): valor is string => typeof valor === 'string' && valor.trim() !== '')
    .join(' · ');

  const clases = [
    'station-card relative rounded-2xl border border-white/[.05] bg-[#0c0c0c] p-4 md:flex md:flex-col',
    estaSonando ? 'border-red-500/30 bg-[#140a0a]' : '',
    resaltada ? 'ring-2 ring-red-500 ring-offset-2 ring-offset-[#0a0a0a]' : '',
  ]
    .filter((clase) => clase !== '')
    .join(' ');

  return (
    <article id={ancla} hidden={oculto} className={clases}>
      <div className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4 md:w-full md:flex-1 md:flex-col md:items-stretch md:justify-between md:p-0">
        <div
          className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-20 md:aspect-[1.4/1] md:h-auto md:w-full md:rounded-xl"
          style={{ background: emisora.color ?? 'linear-gradient(135deg, #1f2937, #050505)' }}
        >
          {imagenFallida ? (
            <div className="flex h-full w-full items-center justify-center">
              <Icono nombre="radio" size={28} className="text-red-500" />
            </div>
          ) : (
            <img
              src={emisora.logo}
              alt={emisora.nombre}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              onError={() => setImagenFallida(true)}
            />
          )}
          <button
            type="button"
            onClick={() => onPlay(emisora)}
            aria-label={estaSonando ? `Pausar ${emisora.nombre}` : `Escuchar ${emisora.nombre}`}
            className="absolute inset-0 flex items-center justify-center bg-black/35 text-white opacity-100 backdrop-blur-[2px] transition hover:bg-black/55 md:m-auto md:h-14 md:w-14 md:scale-75 md:rounded-full md:border md:border-white/10 md:bg-black/40 md:opacity-0 md:backdrop-blur-sm md:transition-all md:duration-300 md:hover:scale-110 md:hover:bg-black/60 md:group-hover:scale-100 md:group-hover:opacity-100"
          >
            <Icono nombre={estaSonando ? 'pause' : 'play'} size={22} fill="currentColor" />
          </button>
          <span className="absolute bottom-1 left-1 z-20 rounded-full border border-white/10 bg-black/70 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-zinc-300 md:bottom-auto md:left-2 md:top-2 md:bg-black/60 md:px-2.5 md:py-1 md:text-[9px] md:tracking-wider md:backdrop-blur-md">
            {emisora.genero}
          </span>
        </div>

        <div className="min-w-0 flex-1 md:flex md:flex-col">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-white sm:text-base">{emisora.nombre}</h3>
              <p className="mt-0.5 truncate text-[11px] text-zinc-400">{emisora.eslogan}</p>
              <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                {ubicacion || 'Radio en vivo'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleFavorita(emisora.id)}
              aria-pressed={esFavorita}
              aria-label={
                esFavorita
                  ? `Quitar ${emisora.nombre} de favoritos`
                  : `Agregar ${emisora.nombre} a favoritos`
              }
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-red-500/30 hover:bg-red-600/20 md:h-8 md:w-8"
            >
              <Icono
                nombre="heart"
                size={14}
                fill={esFavorita ? 'currentColor' : 'none'}
                className={`h-3.5 w-3.5 ${esFavorita ? 'text-red-500' : 'text-zinc-400'}`}
              />
            </button>
          </div>

          <div className="mt-2 flex min-w-0 items-center border-t border-white/5 pt-2 md:mt-1 md:border-t-0 md:pt-0">
            <span className="flex min-w-0 items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${senalDisponible ? 'bg-green-500' : 'bg-zinc-600'}`}
              />
              <span className="truncate text-[9px] uppercase tracking-wide text-zinc-500">
                {senalDisponible ? 'Señal disponible' : 'Próximamente'}
              </span>
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-end gap-2 md:mt-auto md:pt-2">
            <a
              href={mensajeCompartirEmisora(emisora, SITE_URL)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Compartir ${emisora.nombre} por WhatsApp`}
              className="flex h-10 items-center gap-1 px-1 text-[9px] font-semibold uppercase tracking-wide text-zinc-400 transition hover:text-red-400"
            >
              <span>Compartir</span>
              <Icono nombre="chevron-right" size={12} className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={() => onPlay(emisora)}
              className="flex h-10 items-center gap-1 px-1 text-[10px] font-bold uppercase tracking-wider text-red-400 transition hover:text-red-500"
            >
              {estaSonando ? 'Escuchando' : 'Escuchar'}
              <Icono nombre="chevron-right" size={12} className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
