# Estado

Actualizado el 02-12-2026.

## Hecho
- Publicada en https://fabrica-web-mu.vercel.app con las URL de las seis demos.
- Web estática con portada de seis «escaparates», uno por demo, cada uno con la paleta y la letra de su app:
  Recepción 24/7 (azul noche y menta, dial de 24 h), Radar Pyme (oscuro y ámbar, barrido de sonar),
  GymOS (hormigón, azul eléctrico y naranja, QR con anillo de cuenta atrás), Mesa (vino y oliva, plano de la sala),
  Importes, antes Presupuestín (blanco frío, tinta azul y sello «Aprobado») y Libreta (cuadrícula, margen rojo y onda de voz).
- Sección por demo (para quién, qué hace y qué se ve en un minuto) y sección «Cómo trabajo» con las 6 fases.
- Enlaces configurables en `config.js`; sin URL, la demo aparece como «Demo en preparación».
- Responsive (escaparates apilados en móvil), foco visible, enlace para saltar a las demos, movimiento solo si el
  sistema no pide reducirlo y solo en el escaparate abierto.
- CSP en `<meta>` y en cabecera, sin código en línea. 11 comprobaciones con `node --test` y CI en GitHub Actions.
- Revisado con Playwright en 1366 px y 390 px: sin errores de consola; con una URL en la config, el botón pasa a «Abrir demo».
- 02-12-2026, revisión con las Web Interface Guidelines de Vercel: escaparates como lista real de enlaces (`<ul>`/`<li>`),
  nombres en vertical en los escaparates estrechos (ya no se cortan entre 761 y 1400 px), encuadre propio de cada
  ilustración en móvil, contacto por LinkedIn en la cabecera y el pie, Open Graph con `og.png`, fuentes alojadas en
  `fuentes/` (CSP sin dominios externos), `vercel.json` con cabeceras de seguridad, animaciones de menos de 5 s al cargar
  (los bucles siguen solo con el ratón o el foco encima) y `theme-color`. axe sin fallos en 1440, 1024, 820 y 390 px.

## Pendiente
- Ajustar escaparates si el rediseño final de alguna app cambia de paleta o tipografía.
- Si cambia la portada, regenerar `og.png` (1200×630) con una captura de la portada sin la cabecera.
