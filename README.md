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