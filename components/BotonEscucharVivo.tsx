'use client';

import emisorasJson from '@/data/emisoras.json';
import { Icono } from '@/components/Iconos';
import { usePlayer } from '@/context/PlayerContext';
import type { Emisora } from '@/types/emisora';

const EMISORAS_EN_VIVO: readonly Emisora[] = (emisorasJson satisfies Emisora[]).filter(
  (emisora) => emisora.enVivo === true,
);

export interface BotonEscucharVivoProps {
  emisora: Emisora;
  variante?: 'hero' | 'icono';
}

export function BotonEscucharVivo({ emisora, variante = 'hero' }: BotonEscucharVivoProps) {
  const { togglePlay, reproduciendo, cargando } = usePlayer();

  const sonando = reproduciendo;
  const conectando = cargando;
  const nombreIcono = sonando ? 'pause' : 'play';
  const textoBoton = sonando ? 'Pausar' : conectando ? 'Conectando...' : 'Escuchar en vivo';

  const manejarClick = () => {
    if (reproduciendo) {
      togglePlay();
      return;
    }
    const candidatas = EMISORAS_EN_VIVO.length > 0 ? EMISORAS_EN_VIVO : [emisora];
    const elegida = candidatas[Math.floor(Math.random() * candidatas.length)];
    togglePlay(elegida);
  };

  if (variante === 'icono') {
    return (
      <button
        type="button"
        onClick={manejarClick}
        aria-label={textoBoton}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-500"
      >
        <Icono
          nombre={nombreIcono}
          size={16}
          fill="currentColor"
          className="ml-0.5 h-4 w-4"
        />
      </button>
    );
  }

  return (
     <button
      type="button"
      onClick={manejarClick}
      className="flex items-center justify-center gap-2 sm:gap-3 rounded-[10px] sm:rounded-[12px] bg-[#e32832] px-4 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-[15px] font-bold text-white transition hover:scale-[1.02] hover:bg-red-500"
    >
      <Icono
        nombre={nombreIcono}
        size={16}
        fill="currentColor"
        className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white shrink-0"
      />
      <span>{textoBoton}</span>
    </button>
  );
}
