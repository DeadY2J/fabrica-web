# Fábrica · web

Proyecto de Jorge Lamelas: escaparate público de las seis demos de la Fábrica (Recepción 24/7, Radar Pyme, GymOS,
Mesa, Presupuestín y Libreta). Web estática sin dependencias.

## Comandos
- `npm run dev`: http://localhost:3000
- `npm test`: comprobaciones con `node --test`. Deben pasar antes de commitear; las ejecuta la CI.

## Arquitectura
- `config.js`: lo ÚNICO que cambia para publicar (URL de cada demo, repositorio y contacto).
- `index.html`: contenido. Los enlaces llevan `data-demo` y `data-enlace`; `app.js` los rellena desde la config.
- `estilos.css`: la página es neutra y fría; cada demo usa la paleta y la letra de su app (variables en `:root`).

## Convenciones
- Textos visibles en español latinoamericano neutro con tuteo, sin voseo ni modismos. El test lo comprueba.
- Nada de scripts ni estilos en línea: la CSP de `index.html` los bloquea.
- Todo el movimiento va dentro de `@media (prefers-reduced-motion: no-preference)`.
- Si cambia la identidad visual de una app, actualizar su escaparate y sus variables para que coincidan.
