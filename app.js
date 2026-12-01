// Aplica config.js a la página. Sin dependencias. Si falta la configuración, la página sigue siendo legible.
(function () {
  "use strict";

  var config = window.FABRICA || { demos: {}, contacto: {} };

  function urlSegura(valor) {
    if (typeof valor !== "string" || valor === "") return null;
    try {
      var url = new URL(valor);
      return url.protocol === "https:" ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  // Enlaces "Abrir demo" y "Ver código" de cada demo.
  document.querySelectorAll("[data-demo]").forEach(function (enlace) {
    var id = enlace.getAttribute("data-demo");
    var tipo = enlace.getAttribute("data-enlace"); // "demo" | "codigo"
    var datos = config.demos && config.demos[id];
    var url = urlSegura(datos && datos[tipo]);

    if (url) {
      enlace.setAttribute("href", url);
      enlace.removeAttribute("aria-disabled");
      enlace.classList.remove("pendiente");
      if (tipo === "demo") enlace.textContent = enlace.getAttribute("data-texto-listo") || "Abrir demo";
      return;
    }
    if (tipo === "codigo") {
      enlace.hidden = true;
      return;
    }
    // Demo sin URL todavía: queda visible como estado, no como enlace roto.
    enlace.removeAttribute("href");
    enlace.setAttribute("aria-disabled", "true");
    enlace.classList.add("pendiente");
    enlace.textContent = "Demo en preparación";
  });

  // Enlaces de contacto (cabecera y pie). Sin URL en la config, no aparecen.
  var urlContacto = urlSegura(config.contacto && config.contacto.url);
  document.querySelectorAll("[data-contacto]").forEach(function (contacto) {
    if (urlContacto) {
      contacto.setAttribute("href", urlContacto);
      contacto.textContent = contacto.getAttribute("data-texto") || (config.contacto && config.contacto.texto) || "Escríbeme";
      contacto.hidden = false;
    } else {
      contacto.hidden = true;
    }
  });

  // El escaparate que tiene el ratón o el foco se abre; los demás se estrechan (solo en pantallas anchas, ver CSS).
  var escaparates = document.querySelectorAll(".escaparate");
  escaparates.forEach(function (e) {
    e.addEventListener("mouseenter", function () { activar(e); });
    e.addEventListener("focus", function () { activar(e); });
  });
  function activar(elegido) {
    escaparates.forEach(function (e) {
      e.classList.toggle("activo", e === elegido);
    });
  }
})();
