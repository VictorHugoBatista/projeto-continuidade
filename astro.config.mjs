// @ts-check
import { defineConfig } from "astro/config";

// Site estático, sem backend. O conteúdo vive em src/data (camada didática)
// e em src/pages/modulos/*/integral.md (texto integral), nunca no layout.
//
// base: necessário para o GitHub Pages, que publica o site em
// https://victorhugobatista.github.io/projeto-continuidade/ — todos os links
// internos do código passam por src/lib/caminhos.ts, que prefixa este valor.
export default defineConfig({
  site: "https://victorhugobatista.github.io",
  base: "/projeto-continuidade",
});
