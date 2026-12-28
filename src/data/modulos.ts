/**
 * Registro de módulos do Projeto Continuidade.
 *
 * Para acrescentar um módulo novo:
 *   1. crie a pasta `src/pages/modulos/<slug>/` com `index.astro` (didático)
 *      e `integral.md` (texto integral), copiando o padrão de um módulo existente;
 *   2. acrescente uma entrada aqui.
 * O hub (página inicial) lê esta lista — nada mais precisa mudar.
 */

export interface Modulo {
  /** Número de ordem de publicação */
  numero: number;
  slug: string;
  titulo: string;
  subtitulo?: string;
  /** Frase curta exibida no card do hub */
  resumo: string;
  /** Estado de maturidade: "publicado" aparece como link; "em-preparacao" como slot */
  estado: "publicado" | "em-preparacao";
}

export const modulos: Modulo[] = [
  {
    numero: 1,
    slug: "entropia-social",
    titulo: "Entropia Social",
    subtitulo: "A inevitabilidade do desequilíbrio humano",
    resumo:
      "Por que o que depende de cooperação, confiança e conhecimento precisa de manutenção — e o que acontece quando ela falta.",
    estado: "publicado",
  },
  {
    numero: 2,
    slug: "fundamentacao-e-casos",
    titulo: "Cadernos de fundamentação e estudos de caso",
    resumo:
      "Testar as hipóteses do módulo 1 com sociologia, história, economia institucional, ciência política, teoria dos sistemas e estudos de risco.",
    estado: "em-preparacao",
  },
];

export const projeto = {
  nome: "Projeto Continuidade",
  tagline: "Estudos históricos e futurológicos sobre continuidade civilizatória",
  proposta:
    "Fundamentos para uma reflexão sobre manutenção, transformação e continuidade das civilizações — em módulos didáticos, com acesso sempre disponível ao texto integral de cada um.",
};

/**
 * Índice dos dados didáticos por slug, para componentes que precisam dos
 * metadados do módulo a partir do slug (ex.: cabeçalho do módulo).
 * Ao criar um módulo novo, registre-o aqui também.
 */
import { modulo as entropiaSocial } from "./entropia-social";

export const dadosModulo: Record<string, typeof entropiaSocial> = {
  "entropia-social": entropiaSocial,
};
