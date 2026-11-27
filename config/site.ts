import type { Emisora, GeneroDetalle } from '@/types/emisora';

export const SITE_NAME = 'SINTONIA TOTAL';
export const TAGLINE = 'Siente la frecuencia';
export const SITE_URL = 'https://sintoniatotal.orns.me/';
export const SITE_TITLE = 'SINTONIA TOTAL — Siente la frecuencia';
export const SITE_DESCRIPTION =
  'Descubre emisoras de radio en vivo y música gratis. Siente la frecuencia con SINTONIA TOTAL: radio en directo, tus favoritos y música sin fronteras.';
export const SITE_LOCALE = 'es_MX';

export const GENERO_DETALLES: GeneroDetalle[] = [
  { nombre: 'Boleros', descripcion: 'Tríos y Boleros de Felicidad' },
  { nombre: 'Pop', descripcion: 'Los éxitos del momento y la música que más suena.' },
  { nombre: 'Música Grupera', descripcion: 'Banda, Norteño, Cumbias, Rancheras, Mariachi, Corridos, Sierreño y Clásicos.' },
  { nombre: 'Electrónica', descripcion: 'Beats, sintetizadores y ritmos para bailar.' },
  { nombre: 'Jazz', descripcion: 'Improvisación libre, ritmos sincopados y el alma que transforma cada nota.' },
  { nombre: 'Relax', descripcion: 'Música suave para bajar el ritmo y desconectar.' },
  { nombre: 'Rock', descripcion: 'Himnos, riffs y el sonido que nunca muere.' },
];

export const GENEROS: string[] = GENERO_DETALLES.map((detalle) => detalle.nombre);

export const FAVORITOS_STORAGE_KEY = 'sintonia_total_favoritos';

export function mensajeCompartirEmisora(emisora: Emisora, url: string): string {
  const texto = `Escucha ${emisora.nombre} (${emisora.genero}) en ${SITE_NAME}: ${url}#emisora-${emisora.slug}. ${TAGLINE}.`;
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}
