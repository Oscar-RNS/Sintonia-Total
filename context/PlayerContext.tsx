'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { FAVORITOS_STORAGE_KEY } from '@/config/site';
import emisorasJson from '@/data/emisoras.json';
import type { Emisora } from '@/types/emisora';

const EMISORAS: readonly Emisora[] = emisorasJson satisfies Emisora[];

const EMISORA_POR_DEFECTO: Emisora =
  EMISORAS.find((emisora) => emisora.slug === 'grupo-digital-retroland') ?? EMISORAS[0];

type EstadoAudio =
  | 'Listo para conectar'
  | 'Cargando señal...'
  | 'Conectando con la emisora...'
  | 'En vivo'
  | 'Transmitiendo radio'
  | 'Reproducción pausada'
  | 'Pulsa play para iniciar'
  | 'Error de señal'
  | 'Error de conexión';

export interface PlayerContextValue {
  emisoraActual: Emisora | null;
  reproduciendo: boolean;
  cargando: boolean;
  errorAudio: string | null;
  volumen: number;
  barraVisible: boolean;
  togglePlay: (emisora?: Emisora) => void;
  setVolumen: (volumen: number) => void;
  aleatorio: () => void;
  cerrar: () => void;
  favoritos: string[];
  esFavorita: (id: string) => boolean;
  toggleFavorita: (id: string) => void;
  estado: string;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

function esArregloDeCadenas(valor: unknown): valor is string[] {
  if (!Array.isArray(valor)) return false;
  return valor.every((elemento: unknown) => typeof elemento === 'string');
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const peticionRef = useRef(0);
  const conectandoRef = useRef(false);
  const emisoraRef = useRef<Emisora | null>(EMISORA_POR_DEFECTO);
  const volumenRef = useRef(0.8);
  const favoritosRef = useRef<string[]>([]);

  const [emisoraActual, setEmisoraActual] = useState<Emisora | null>(EMISORA_POR_DEFECTO);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [errorAudio, setErrorAudio] = useState<string | null>(null);
  const [volumen, setVolumenState] = useState(0.8);
  const [barraVisible, setBarraVisible] = useState(false);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [estado, setEstado] = useState<EstadoAudio>('Listo para conectar');

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = volumenRef.current;
    audioRef.current = audio;

    const alReproducir = () => {
      conectandoRef.current = false;
      setReproduciendo(true);
      setCargando(false);
      setErrorAudio(null);
      setEstado(emisoraRef.current?.enVivo === true ? 'En vivo' : 'Transmitiendo radio');
    };

    const alPausar = () => {
      if (conectandoRef.current) return;
      setReproduciendo(false);
      setCargando(false);
      setEstado('Reproducción pausada');
    };

    const alEsperar = () => {
      setCargando(true);
      setErrorAudio(null);
      setEstado('Cargando señal...');
    };

    const alError = () => {
      conectandoRef.current = false;
      setCargando(false);
      setReproduciendo(false);
      setErrorAudio('La señal de esta emisora no está disponible en este momento.');
      setEstado('Error de señal');
    };

    const alTerminar = () => {
      conectandoRef.current = false;
      setCargando(false);
      setReproduciendo(false);
      setEstado('Pulsa play para iniciar');
    };

    audio.addEventListener('playing', alReproducir);
    audio.addEventListener('pause', alPausar);
    audio.addEventListener('waiting', alEsperar);
    audio.addEventListener('error', alError);
    audio.addEventListener('ended', alTerminar);

    return () => {
      audio.removeEventListener('playing', alReproducir);
      audio.removeEventListener('pause', alPausar);
      audio.removeEventListener('waiting', alEsperar);
      audio.removeEventListener('error', alError);
      audio.removeEventListener('ended', alTerminar);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    try {
      const guardado = window.localStorage.getItem(FAVORITOS_STORAGE_KEY);
      if (guardado !== null) {
        const parseado: unknown = JSON.parse(guardado);
        if (esArregloDeCadenas(parseado)) {
          favoritosRef.current = parseado;
          setFavoritos(parseado);
        }
      }
    } catch {
      favoritosRef.current = [];
      setFavoritos([]);
    }
  }, []);

  const pausar = useCallback(() => {
    peticionRef.current += 1;
    conectandoRef.current = false;
    const audio = audioRef.current;
    if (audio !== null && !audio.paused) {
      audio.pause();
    }
    setReproduciendo(false);
    setCargando(false);
    setEstado('Reproducción pausada');
  }, []);

  const togglePlay = useCallback((emisora?: Emisora) => {
    const audio = audioRef.current;
    const destino = emisora ?? emisoraRef.current;
    if (audio === null || destino === null) return;

    const mismaEmisora =
      emisoraRef.current !== null &&
      emisoraRef.current.id === destino.id &&
      audio.src !== '' &&
      !audio.paused;

    if (mismaEmisora) {
      pausar();
      return;
    }

    const token = ++peticionRef.current;
    conectandoRef.current = true;
    emisoraRef.current = destino;
    setEmisoraActual(destino);
    setBarraVisible(true);
    setErrorAudio(null);
    setCargando(true);
    setEstado('Conectando con la emisora...');

    const url = destino.streamUrl.trim();
    if (url === '') {
      conectandoRef.current = false;
      audio.pause();
      audio.removeAttribute('src');
      setCargando(false);
      setErrorAudio('Esta emisora no tiene una señal configurada.');
      setEstado('Error de señal');
      return;
    }

    if (audio.src !== url) {
      audio.src = url;
    }
    audio.volume = volumenRef.current;

    void audio
      .play()
      .then(() => {
        if (token !== peticionRef.current || audio.paused) return;
        conectandoRef.current = false;
        setReproduciendo(true);
        setCargando(false);
        setErrorAudio(null);
        setEstado(destino.enVivo === true ? 'En vivo' : 'Transmitiendo radio');
      })
      .catch((error: unknown) => {
        if (token !== peticionRef.current) return;
        conectandoRef.current = false;
        setCargando(false);
        if (error instanceof DOMException && error.name === 'NotAllowedError') {
          setEstado('Pulsa play para iniciar');
          return;
        }
        setErrorAudio('No pudimos iniciar la transmisión. Verifica tu conexión e inténtalo de nuevo.');
        setEstado('Error de conexión');
      });
  }, [pausar]);

  const setVolumen = useCallback((valor: number) => {
    const normalizado = Math.min(1, Math.max(0, valor));
    volumenRef.current = normalizado;
    setVolumenState(normalizado);
    const audio = audioRef.current;
    if (audio !== null) audio.volume = normalizado;
  }, []);

  const aleatorio = useCallback(() => {
    if (EMISORAS.length === 0) return;
    const indice = Math.floor(Math.random() * EMISORAS.length);
    setBarraVisible(true);
    togglePlay(EMISORAS[indice]);
  }, [togglePlay]);

  const cerrar = useCallback(() => {
    peticionRef.current += 1;
    conectandoRef.current = false;
    const audio = audioRef.current;
    if (audio !== null) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setReproduciendo(false);
    setCargando(false);
    setErrorAudio(null);
    setBarraVisible(false);
    setEstado('Pulsa play para iniciar');
  }, []);

  const esFavorita = useCallback((id: string) => favoritos.includes(id), [favoritos]);

  const toggleFavorita = useCallback((id: string) => {
    const anteriores = favoritosRef.current;
    const siguientes = anteriores.includes(id)
      ? anteriores.filter((favorito) => favorito !== id)
      : [...anteriores, id];
    favoritosRef.current = siguientes;
    setFavoritos(siguientes);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(FAVORITOS_STORAGE_KEY, JSON.stringify(siguientes));
      } catch {
        // El almacenamiento puede estar bloqueado; el estado en memoria sigue vigente.
      }
    }
  }, []);

  const valor = useMemo<PlayerContextValue>(
    () => ({
      emisoraActual,
      reproduciendo,
      cargando,
      errorAudio,
      volumen,
      barraVisible,
      togglePlay,
      setVolumen,
      aleatorio,
      cerrar,
      favoritos,
      esFavorita,
      toggleFavorita,
      estado,
    }),
    [
      emisoraActual,
      reproduciendo,
      cargando,
      errorAudio,
      volumen,
      barraVisible,
      togglePlay,
      setVolumen,
      aleatorio,
      cerrar,
      favoritos,
      esFavorita,
      toggleFavorita,
      estado,
    ],
  );

  return <PlayerContext.Provider value={valor}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const contexto = useContext(PlayerContext);
  if (contexto === null) {
    throw new Error('usePlayer debe utilizarse dentro de un PlayerProvider.');
  }
  return contexto;
}
