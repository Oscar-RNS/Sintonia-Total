'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Buscador } from '@/components/Buscador';
import { EmisoraCard } from '@/components/EmisoraCard';
import { Icono } from '@/components/Iconos';
import { Paginador } from '@/components/Paginador';
import { GENEROS } from '@/config/site';
import { useFiltros } from '@/context/FiltrosContext';
import { usePlayer } from '@/context/PlayerContext';
import type { DirectorioProps, Emisora } from '@/types/emisora';

const POR_PAGINA = 12;

function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
}

export function DirectorioEstaciones({
  emisoras,
  consulta,
  generoActivo: generoInicial,
  soloFavoritos: favoritosIniciales,
  paginaActual: paginaInicial,
  onGeneroChange,
  onFavoritosChange,
  onPaginaChange,
  onPlay,
  onToggleFavorita,
  idPrefix,
}: DirectorioProps) {
  const {
    consulta: consultaContexto,
    generoActivo,
    soloFavoritos,
    paginaActual,
    setConsulta,
    setGenero,
    setSoloFavoritos,
    setPagina,
    irAEmisora,
    limpiarFiltros,
  } = useFiltros();
  const { favoritos, esFavorita, toggleFavorita, emisoraActual, reproduciendo, togglePlay } =
    usePlayer();

  const semillaAplicada = useRef(false);
  useEffect(() => {
    if (semillaAplicada.current) return;
    semillaAplicada.current = true;
    if (consulta.trim() !== '') setConsulta(consulta);
    if (typeof generoInicial === 'string') setGenero(generoInicial);
    if (favoritosIniciales === true) setSoloFavoritos(true);
    if (typeof paginaInicial === 'number' && paginaInicial > 1) setPagina(paginaInicial);
  }, [
    consulta,
    generoInicial,
    favoritosIniciales,
    paginaInicial,
    setConsulta,
    setGenero,
    setSoloFavoritos,
    setPagina,
  ]);

  useEffect(() => {
    const procesarHash = () => {
      const coincidencia = /^#emisora-([a-z0-9-]+)$/.exec(window.location.hash);
      if (coincidencia !== null) {
        irAEmisora(coincidencia[1]);
      }
    };
    procesarHash();
    window.addEventListener('hashchange', procesarHash);
    return () => window.removeEventListener('hashchange', procesarHash);
  }, [irAEmisora]);

  const cambiarGenero = useCallback(
    (genero: string | null) => {
      setGenero(genero);
      onGeneroChange?.(genero);
    },
    [setGenero, onGeneroChange],
  );

  const cambiarFavoritos = useCallback(
    (solo: boolean) => {
      setSoloFavoritos(solo);
      onFavoritosChange?.(solo);
    },
    [setSoloFavoritos, onFavoritosChange],
  );

  const cambiarPagina = useCallback(
    (pagina: number) => {
      setPagina(pagina);
      onPaginaChange?.(pagina);
    },
    [setPagina, onPaginaChange],
  );

  const reproducir = useCallback(
    (emisora: Emisora) => {
      if (onPlay) {
        onPlay(emisora);
        return;
      }
      togglePlay(emisora);
    },
    [onPlay, togglePlay],
  );

  const alternarFavorita = useCallback(
    (id: string) => {
      if (onToggleFavorita) {
        onToggleFavorita(id);
        return;
      }
      toggleFavorita(id);
    },
    [onToggleFavorita, toggleFavorita],
  );

  const textoBusqueda = normalizar(consultaContexto.trim());

  const coincidentes = useMemo(
    () =>
      emisoras.filter((emisora) => {
        const porGenero = generoActivo === null || emisora.genero === generoActivo;
        const porFavorito = !soloFavoritos || esFavorita(emisora.id);
        const textoEmisora = normalizar(
          `${emisora.nombre} ${emisora.genero} ${emisora.eslogan} ${emisora.ciudad ?? ''}`,
        );
        const porTexto = textoBusqueda === '' || textoEmisora.includes(textoBusqueda);
        return porGenero && porFavorito && porTexto;
      }),
    [emisoras, generoActivo, soloFavoritos, esFavorita, textoBusqueda],
  );

  const totalPaginas = Math.max(1, Math.ceil(coincidentes.length / POR_PAGINA));
  const paginaSegura = Math.min(Math.max(1, paginaActual), totalPaginas);

  const idsVisibles = useMemo(() => {
    const ids = new Set<string>();
    const inicio = (paginaSegura - 1) * POR_PAGINA;
    const fin = inicio + POR_PAGINA;
    coincidentes.forEach((emisora, indice) => {
      if (indice >= inicio && indice < fin) {
        ids.add(emisora.id);
      }
    });
    return ids;
  }, [coincidentes, paginaSegura]);

  const claseChip = 'inline-flex h-10 shrink-0 items-center rounded-full px-5 text-xs transition';
  const chipActivo = 'bg-red-600 font-semibold text-white';
  const chipInactivo = 'border border-white/10 font-medium text-zinc-400 hover:bg-white/5';
  const chipFavoritosActivo =
    'border border-red-500/30 bg-red-500/10 font-semibold text-red-400';
  const todasActiva = generoActivo === null && !soloFavoritos;

  return (
    <section id="estaciones" className="mt-12 md:mt-40 scroll-mt-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-red-600" />
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-red-500">
              ENCUENTRA TU FRECUENCIA
            </span>
          </div>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Explora <span className="text-red-500">estaciones.</span>
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Un universo de sonidos, listo para acompañarte.
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-black text-white">
            {String(coincidentes.length).padStart(2, '0')}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            Estaciones
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
       <div className="no-scrollbar -mx-4 flex flex-1 flex-nowrap gap-1.5 sm:gap-2 overflow-x-auto whitespace-nowrap px-4 py-2 sm:py-3 touch-pan-x lg:mx-0 lg:px-0">
        <button
          type="button"
          onClick={() => cambiarGenero(null)}
          className={`${claseChip} !px-3 !py-1 !text-[11px] sm:!px-4 sm:!py-1.5 sm:!text-xs ${
            todasActiva ? chipActivo : chipInactivo
          }`}
        >
          Todas
        </button>
        {GENEROS.map((genero) => (
          <button
            key={genero}
            type="button"
            onClick={() => cambiarGenero(genero)}
            className={`${claseChip} !px-3 !py-1 !text-[11px] sm:!px-4 sm:!py-1.5 sm:!text-xs ${
              !soloFavoritos && generoActivo === genero ? chipActivo : chipInactivo
            }`}
          >
            {genero}
          </button>
         ))}
        </div>
        <div className="flex w-full items-center gap-3 lg:w-auto">
          <Buscador />
          <button
            type="button"
            onClick={() => cambiarFavoritos(!soloFavoritos)}
            aria-pressed={soloFavoritos}
            className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition hover:bg-white/5 ${
              soloFavoritos
                ? chipFavoritosActivo
                : 'border-white/10 font-medium text-zinc-400'
            }`}
          >
            <Icono nombre="heart" size={16} className="h-4 w-4" />
            Favoritos
            <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-300">
              {favoritos.length}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {emisoras.map((emisora) => (
          <EmisoraCard
            key={emisora.id}
            emisora={emisora}
            esFavorita={esFavorita(emisora.id)}
            estaSonando={emisoraActual?.id === emisora.id && reproduciendo}
            onPlay={reproducir}
            onToggleFavorita={alternarFavorita}
            idPrefix={idPrefix}
            oculto={!idsVisibles.has(emisora.id)}
          />
        ))}
      </div>

      {coincidentes.length === 0 ? (
        <div className="glass mt-8 rounded-3xl px-6 py-16 text-center">
          <Icono nombre="radio" size={48} className="mx-auto h-12 w-12 text-zinc-600" />
          <h3 className="mt-4 text-lg font-bold">No encontramos emisoras</h3>
          <p className="mt-2 text-sm text-zinc-500">
            Prueba otra búsqueda o cambia los filtros.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="mt-6 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-bold"
          >
            Ver todas las emisoras
          </button>
        </div>
      ) : null}

      <Paginador
        paginaActual={paginaSegura}
        totalPaginas={totalPaginas}
        onCambiarPagina={cambiarPagina}
      />
    </section>
  );
}
