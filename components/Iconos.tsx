import type { SVGProps } from 'react';

export type NombreIcono =
  | 'radio'
  | 'play'
  | 'pause'
  | 'chevron-right'
  | 'check'
  | 'heart'
  | 'headphones'
  | 'search'
  | 'skip-back'
  | 'skip-forward'
  | 'volume-2'
  | 'disc-3'
  | 'x';

export interface IconoProps {
  nombre: NombreIcono;
  className?: string;
  size?: number;
  fill?: string;
}

export function Icono({ nombre, className, size = 24, fill = 'none' }: IconoProps) {
  const comunes: SVGProps<SVGSVGElement> = {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill,
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
    focusable: 'false',
  };

  switch (nombre) {
    case 'radio':
      return (
        <svg {...comunes}>
          <circle cx="12" cy="12" r="2" />
          <path d="M4.93 19.07a10 10 0 0 1 0-14.14" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          <path d="M7.76 16.24a6 6 0 0 1 0-8.48" />
          <path d="M16.24 7.76a6 6 0 0 1 0 8.48" />
        </svg>
      );
    case 'play':
      return (
        <svg {...comunes}>
          <path d="M7 4.5v15l12-7.5-12-7.5z" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...comunes}>
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      );
    case 'chevron-right':
      return (
        <svg {...comunes}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      );
    case 'check':
      return (
        <svg {...comunes}>
          <path d="M20 6L9 17l-5-5" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...comunes}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      );
    case 'headphones':
      return (
        <svg {...comunes}>
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
          <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      );
    case 'search':
      return (
        <svg {...comunes}>
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      );
    case 'skip-back':
      return (
        <svg {...comunes}>
          <path d="M19 20L9 12l10-8v16z" />
          <path d="M5 19V5" />
        </svg>
      );
    case 'skip-forward':
      return (
        <svg {...comunes}>
          <path d="M5 4l10 8-10 8V4z" />
          <path d="M19 5v14" />
        </svg>
      );
    case 'volume-2':
      return (
        <svg {...comunes}>
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      );
    case 'disc-3':
      return (
        <svg {...comunes}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2a10 10 0 0 1 10 10" />
        </svg>
      );
    case 'x':
      return (
        <svg {...comunes}>
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      );
  }
}
