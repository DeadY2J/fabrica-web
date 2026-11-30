// Lo ÚNICO que cambia para publicar la web: los enlaces a cada demo y el contacto.
// - `demo`: URL pública de la demo desplegada. Si está vacía, la web muestra "Demo en preparación".
// - `codigo`: repositorio revisable. Vacío = no se muestra el enlace.
// Solo se aceptan URLs https://. Los tests comprueban que los seis identificadores existen en index.html.
window.FABRICA = {
  demos: {
    recepcion: {
      demo: "https://recepcion-24-7.vercel.app", // [URL_DEMO_RECEPCION]
      codigo: "https://github.com/DeadY2J/recepcion-24-7",
    },
    radar: {
      demo: "https://radar-pyme.vercel.app", // [URL_DEMO_RADAR]
      codigo: "https://github.com/DeadY2J/radar-pyme",
    },
    gymos: {
      demo: "https://gymos-virid-pi.vercel.app", // [URL_DEMO_GYMOS]
      codigo: "https://github.com/DeadY2J/gymos",
    },
    mesa: {
      demo: "https://mesa-sigma-three.vercel.app", // [URL_DEMO_MESA]
      codigo: "https://github.com/DeadY2J/mesa",
    },
    presupuestin: {
      demo: "https://presupuestin.vercel.app", // [URL_DEMO_PRESUPUESTIN] Importes: el repo y la URL conservan el nombre antiguo
      codigo: "https://github.com/DeadY2J/presupuestin",
    },
    libreta: {
      demo: "https://libreta-mu.vercel.app", // [URL_DEMO_LIBRETA]
      codigo: "https://github.com/DeadY2J/libreta",
    },
  },
  contacto: {
    // Enlace completo, por ejemplo https://wa.me/34600000000 o https://www.linkedin.com/in/usuario
    // Vacío = el botón de contacto no aparece.
    url: "", // [URL_CONTACTO]
    texto: "Escríbeme",
  },
};
