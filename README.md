# Fábrica web

Web estática con las seis demos de la Fábrica de software para pymes de España y Latinoamérica:
Recepción 24/7, Radar Pyme, GymOS, Mesa, Importes y Libreta.

HTML, CSS y un poco de JavaScript, sin dependencias ni paso de compilación.

## Publicar los enlaces

Todo lo que cambia está en [`config.js`](config.js):

- `demos.<id>.demo`: URL pública de cada demo. Vacía = la web muestra «Demo en preparación».
- `demos.<id>.codigo`: repositorio revisable. Vacío = no se muestra «Ver el código».
- `contacto.url` y `contacto.texto`: botón de contacto de la cabecera. Vacío = no aparece.

Solo se aceptan URLs `https://`.

## Comandos

- `npm run dev`: sirve la web en http://localhost:3000.
- `npm test`: comprobaciones (config, enlaces, CSP sin código en línea, movimiento reducido, español neutro). Las ejecuta también la CI.

## Despliegue

Cualquier hosting estático (Vercel, Netlify, GitHub Pages) sirviendo la raíz del repositorio. No necesita variables de entorno.
