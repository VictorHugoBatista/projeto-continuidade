/**
 * Prefixa caminhos absolutos com a base do site (necessária no GitHub Pages,
 * onde o site vive em /projeto-continuidade/).
 *
 * Use sempre: caminho("/modulos/entropia-social/") — nunca hrefs absolutos
 * hardcoded. Em desenvolvimento, BASE_URL é "/" e o resultado é igual ao
 * caminho original.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function caminho(caminhoAbsoluto: string): string {
  return `${BASE}${caminhoAbsoluto.startsWith("/") ? caminhoAbsoluto : `/${caminhoAbsoluto}`}`;
}
