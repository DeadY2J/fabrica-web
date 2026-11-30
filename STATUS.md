# Estado

Actualizado el 28-11-2026.

## Hecho
- Web estática con portada de seis «escaparates», uno por demo, cada uno con la paleta y la letra de su app:
  Recepción 24/7 (azul noche y menta, dial de 24 h), Radar Pyme (oscuro y ámbar, barrido de sonar),
  GymOS (hormigón, azul eléctrico y naranja, QR con anillo de cuenta atrás), Mesa (vino y oliva, plano de la sala),
  Importes, antes Presupuestín (blanco frío, tinta azul y sello «Aprobado») y Libreta (cuadrícula, margen rojo y onda de voz).
- Sección por demo (para quién, qué hace y qué se ve en un minuto) y sección «Cómo trabajo» con las 6 fases.
- Enlaces configurables en `config.js`; sin URL, la demo aparece como «Demo en preparación».
- Responsive (escaparates apilados en móvil), foco visible, enlace para saltar a las demos, movimiento solo si el
  sistema no pide reducirlo y solo en el escaparate abierto.
- CSP en `<meta>` sin código en línea. 7 comprobaciones con `node --test` y CI en GitHub Actions.
- Revisado con Playwright en 1366 px y 390 px: sin errores de consola; con una URL en la config, el botón pasa a «Abrir demo».

## Pendiente
- Rellenar en `config.js` las URL de las seis demos cuando estén desplegadas y el enlace de contacto.
- Comprobar que los seis repositorios son públicos antes de publicar los enlaces «Ver el código»
  (si alguno es privado, dejar su `codigo` vacío).
- Ajustar escaparates si el rediseño final de alguna app cambia de paleta o tipografía.
- Las fuentes se cargan de Google Fonts; para no depender de terceros se pueden alojar en el repo.
- Cabeceras de seguridad HTTP (frame-ancestors, HSTS) dependen del hosting elegido: añadirlas al desplegar.
- No desplegado.
