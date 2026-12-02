# Portafolio

Sitio personal hecho con [Bun](https://bun.com), React y Tailwind CSS.

```sh
bun install
bun dev          # servidor de desarrollo con hot reload en http://localhost:3000
bun run build    # sitio estático en dist/
bun typecheck    # revisión de tipos
```

## Estructura

```text
src/
├── index.html      # punto de entrada (título, meta, favicon)
├── frontend.tsx    # monta React
├── App.tsx         # la página
├── components/
├── icons/          # íconos SVG como componentes
├── assets/         # imágenes (se importan desde el código)
└── styles/global.css
build.ts            # build de producción (carga el plugin de Tailwind)
```

`dist/` es estático: se puede publicar en cualquier hosting con `bun run build`
como comando de build y `dist` como carpeta de salida.
