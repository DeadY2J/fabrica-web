// Comprobaciones de la web estática. Sin dependencias: node --test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../estilos.css", import.meta.url), "utf8");
const configTexto = readFileSync(new URL("../config.js", import.meta.url), "utf8");

function leerConfig() {
  const contexto = { window: {} };
  vm.runInNewContext(configTexto, contexto);
  return contexto.window.FABRICA;
}

const IDS = ["recepcion", "radar", "gymos", "mesa", "presupuestin", "libreta"];

test("config.js define las seis demos y nada más", () => {
  const config = leerConfig();
  assert.deepEqual(Object.keys(config.demos).sort(), [...IDS].sort());
});

test("cada demo de la config tiene su sección, su escaparate y sus dos enlaces en index.html", () => {
  for (const id of IDS) {
    assert.match(html, new RegExp(`<article[^>]*id="${id}"`), `falta la sección ${id}`);
    assert.match(html, new RegExp(`class="escaparate[^"]*"[^>]*href="#${id}"`), `falta el escaparate ${id}`);
    assert.match(html, new RegExp(`data-demo="${id}" data-enlace="demo"`), `falta el enlace a la demo ${id}`);
    assert.match(html, new RegExp(`data-demo="${id}" data-enlace="codigo"`), `falta el enlace al código ${id}`);
  }
});

test("los enlaces configurados están vacíos o son https", () => {
  const config = leerConfig();
  const urls = [config.contacto.url, ...IDS.flatMap((id) => [config.demos[id].demo, config.demos[id].codigo])];
  for (const url of urls) {
    assert.equal(typeof url, "string");
    if (url !== "") assert.equal(new URL(url).protocol, "https:", `URL no segura: ${url}`);
  }
});

test("sin scripts ni estilos en línea (la CSP los bloquearía)", () => {
  assert.match(html, /http-equiv="Content-Security-Policy"/);
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/, "hay un <script> en línea");
  assert.doesNotMatch(html, /\sstyle="/, "hay un atributo style");
  assert.doesNotMatch(html, /\son[a-z]+="/, "hay un manejador de eventos en línea");
});

test("no hay enlaces rotos a '#'", () => {
  assert.doesNotMatch(html, /href="#"/);
});

test("el movimiento respeta prefers-reduced-motion", () => {
  const animaciones = css.match(/animation:/g) ?? [];
  const bloque = css.split("@media (prefers-reduced-motion: no-preference)")[1]?.split("@media (prefers-reduced-motion: reduce)")[0] ?? "";
  assert.equal((bloque.match(/animation:/g) ?? []).length, animaciones.length, "hay animaciones fuera del bloque no-preference");
});

test("textos en español neutro: sin voseo ni modismos regionales", () => {
  const visible = (html + "\n" + configTexto)
    .replace(/<[^>]+>/g, " ")
    .toLowerCase();
  const prohibidas = [
    /\bche\b/, /\bvos\b/, /\bacá\b/, /\ballá\b/, /\bre\s+(bueno|lindo|fácil)/, /\bpana\b/, /\bgüey\b/, /\bwey\b/,
    /\bturnos?\b/, /\bseña\b/, /\bplata\b/, /\bmesero\b/, /\bcamarero\b/, /\bmozo\b/, /\bchamba\b/, /\bvale\b/,
    /\bquerés\b/, /\bpodés\b/, /\btenés\b/, /\bsabés\b/, /\bmirá\b/, /\bprobá\b/, /\bescribime\b/, /\babrí\b/,
    /\bvosotros\b/, /\bpodéis\b/, /\bordenador\b/, /\bmóvil\b/,
  ];
  for (const patron of prohibidas) assert.doesNotMatch(visible, patron, `texto no neutro: ${patron}`);
});
