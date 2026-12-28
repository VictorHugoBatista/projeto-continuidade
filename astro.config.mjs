// @ts-check
import { defineConfig } from "astro/config";

// Site estático, sem backend. O conteúdo vive em src/data (camada didática)
// e em src/pages/modulos/*/integral.md (texto integral), nunca no layout.
export default defineConfig({
  site: "https://projetocontinuidade.local",
});
