'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import emisorasJson from '@/data/emisoras.json';
import type { Emisora } from '@/types/emisora';

const POR_PAGINA = 12;
const EMISORAS: readonly Emisora[] = emisorasJson satisfies Emisora[];

export interface FiltrosContextValue {
  consulta: string;
  generoActivo: string | null;
  soloFavoritos: boolean;
  paginaActual: number;
  emisoraResaltada: string | null;
  setConsulta: (consulta: string) => void;
  setGenero: (genero: string | null) => void;
  setSoloFavoritos: (solo: boolean) => void;
  setPagina: (pagina: number) => void;
  verFavoritos: () => void;
  limpiarFiltros: () => void;
  irAEmisora: (slug: string) => void;
}

const FiltrosContext = createContext<FiltrosContextValue | null>(null);

export function FiltrosProvider({ children }: { children: ReactNode }) {
  const [consulta, setConsultaState] = useState('');
  const [generoActivo, setGeneroState] = useState<string | null>(null);
  const [soloFavoritos, setSoloFavoritosState] = useState(false);
  const [paginaActual, setPaginaState] = useState(1);
  const [emisoraResaltada, setEmisoraResaltadaState] = useState<string | null>(null);

  const setConsulta = useCallback((valor: string) => {
    setConsultaState(valor);
    setPaginaState(1);
  }, []);

  const setGenero = useCallback((genero: string | null) => {
    setGeneroState(genero);
    setSoloFavoritosState(false);
    setPaginaState(1);
  }, []);

  const setSoloFavoritos = useCallback((solo: boolean) => {
    setSoloFavoritosState(solo);
    if (solo) {
      setGeneroState(null);
    }
    setPaginaState(1);
  }, []);

  const setPagina = useCallback((pagina: number) => {
    setPaginaState(Math.max(1, Math.floor(pagina)));
  }, []);

  const limpiarFiltros = useCallback(() => {
    setConsultaState('');
    setGeneroState(null);
    setSoloFavoritosState(false);
    setPaginaState(1);
    setEmisoraResaltadaState(null);
  }, []);

  const verFavoritos = useCallback(() => {
    setSoloFavoritosState(true);
    setGeneroState(null);
    setConsultaState('');
    setPaginaState(1);
    if (typeof document !== 'undefined') {
      document.getElementById('estaciones')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const irAEmisora = useCallback((slug: string) => {
    const indice = EMISORAS.findIndex((emisora) => emisora.slug === slug);
    const pagina = indice >= 0 ? Math.floor(indice / POR_PAGINA) + 1 : 1;
    setConsultaState('');
    setGeneroState(null);
    setSoloFavoritosState(false);
    setPaginaState(pagina);
    setEmisoraResaltadaState(slug);
    if (typeof document !== 'undefined') {
      const objetivo = `emisora-${slug}`;
      requestAnimationFrame(() => {
        const tarjeta = document.getElementById(objetivo);
        if (tarjeta !== null) {
          tarjeta.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        document.getElementById('estaciones')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  const valor = useMemo<FiltrosContextValue>(
    () => ({
      consulta,
      generoActivo,
      soloFavoritos,
      paginaActual,
      emisoraResaltada,
      setConsulta,
      setGenero,
      setSoloFavoritos,
      setPagina,
      verFavoritos,
      limpiarFiltros,
      irAEmisora,
    }),
    [
      consulta,
      generoActivo,
      soloFavoritos,
      paginaActual,
      emisoraResaltada,
      setConsulta,
      setGenero,
      setSoloFavoritos,
      setPagina,
      verFavoritos,
      limpiarFiltros,
      irAEmisora,
    ],
  );

  return <FiltrosContext.Provider value={valor}>{children}</FiltrosContext.Provider>;
}

export function useFiltros(): FiltrosContextValue {
  const contexto = useContext(FiltrosContext);
  if (contexto === null) {
    throw new Error('useFiltros debe utilizarse dentro de un FiltrosProvider.');
  }
  return contexto;
}
