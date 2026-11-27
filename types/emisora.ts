import type { ReactNode } from 'react';

export interface Emisora {
  id: string;
  slug: string;
  nombre: string;
  genero: string;
  eslogan: string;
  streamUrl: string;
  frecuencia?: string;
  ciudad?: string;
  logo: string;
  destacada: boolean;
  enVivo?: boolean;
  color?: string;
}

export interface EmisoraCardProps {
  emisora: Emisora;
  esFavorita: boolean;
  estaSonando: boolean;
  onPlay: (emisora: Emisora) => void;
  onToggleFavorita: (id: string) => void;
  idPrefix?: string;
  oculto?: boolean;
}

export interface PlayerProps {
  emisoraActual: Emisora | null;
  reproduciendo: boolean;
  cargando: boolean;
  volumen: number;
  errorAudio: string | null;
  onTogglePlay: () => void;
  onVolumenChange: (volumen: number) => void;
  onAleatorio: () => void;
  onCerrar: () => void;
}

export interface DirectorioProps {
  emisoras: Emisora[];
  consulta: string;
  generoActivo?: string | null;
  soloFavoritos?: boolean;
  favoritos?: readonly string[];
  paginaActual?: number;
  emisoraActual?: Emisora | null;
  reproduciendo?: boolean;
  onGeneroChange?: (genero: string | null) => void;
  onFavoritosChange?: (soloFavoritos: boolean) => void;
  onPaginaChange?: (pagina: number) => void;
  onPlay?: (emisora: Emisora) => void;
  onToggleFavorita?: (id: string) => void;
  idPrefix?: string;
}

export interface PaginadorProps {
  paginaActual: number;
  totalPaginas: number;
  onCambiarPagina: (pagina: number) => void;
}

export interface GeneroDetalle {
  nombre: string;
  descripcion: string;
}

export interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
}
