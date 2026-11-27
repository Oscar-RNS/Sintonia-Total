# SINTONÍA TOTAL

Un sitio de radio en vivo y descubrimiento musical, construido con Next.js App Router y desplegado en un hosting cPanel/Apache/LiteSpeed usando `output: 'export'` para renderizarlo en archivos estáticos.

## Stack

- Next.js 16.4.6 (App Router)
- React 19.3.1
- TypeScript 5.9.3 en modo estricto
- Tailwind CSS 4.3.5

El proyecto utiliza `output: 'export'`. Cada ruta se renderiza a archivos estáticos HTML, CSS y JavaScript en tiempo de compilación (*build time*), por lo que el sitio desplegado no requiere un entorno de ejecución de Node.js ni una base de datos. `trailingSlash: true` mantiene las URLs amigables en Apache, y las imágenes se dejan sin optimizar para no requerir un servidor optimizador de imágenes. El resultado es una carpeta de archivos que una cuenta de cPanel puede servir directamente.

## Comandos locales

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:3000
npm run typecheck  # tsc --noEmit, validación estricta de tipos
npm run build      # exportación estática hacia out/
```

## Despliegue

`npm run build` genera el sitio estático dentro de `out/`.

1. Abre el Administrador de Archivos (*File Manager*) de cPanel y ve a `public_html`.
2. Sube el CONTENIDO de `out/` dentro de `public_html` (no la carpeta `out` en sí). `index.html` debe quedar directamente en `public_html`.
3. Incluye el archivo oculto `.htaccess`. Activa "Mostrar archivos ocultos" (*Show Hidden Files*) en el Administrador de Archivos para poder verlo y subirlo; muchos clientes FTP también ocultan los archivos que empiezan con punto por defecto.
4. Asegúrate de que `404.html` esté en la raíz para que funcione la página de error personalizada.
5. `sitemap.xml` y `robots.txt` se generan automáticamente durante la compilación mediante `app/sitemap.ts` y `app/robots.ts`; confirma que ambos estén incluidos en la subida.

 Las reglas del archivo `.htaccess` fuerzan HTTPS y el dominio sin `www` mediante una redirección 301, redirigen los errores 404 a `404.html` y configuran encabezados de caché para imágenes, fuentes, CSS y JS.

## Vista previa estática local

```bash
npx serve out
```

`npm start` ejecuta `next start`, el cual está diseñado para un servidor Next.js y NO sirve una exportación estática. Usa `npx serve out` (u otro servidor de archivos estáticos) para previsualizar los archivos exactos que vas a subir.

## Notas

- El proyecto no utiliza base de datos; todo el catálogo de estaciones de radio se gestiona desde un archivo JSON local (`data/`), el cual se lee durante la compilación estática (y se mantiene fuera del repositorio por privacidad).
- Las tarjetas de estaciones se renderizan en el HTML inicial para la indexación en motores de búsqueda. La paginación oculta las tarjetas fuera de página usando el atributo `hidden`; nunca las elimina del DOM.
- Los favoritos se guardan por navegador en `localStorage` bajo la clave `sintonia_total_favoritos`. No se sincronizan con una cuenta ni con un servidor.
- Si una transmisión en vivo falla, el reproductor muestra un mensaje de estado dentro de la aplicación en lugar de romper la página.
- Se incluye JSON-LD (una entidad `BroadcastService` junto con un `ItemList` de las estaciones) incrustado en la página de inicio para proporcionar datos estructurados.