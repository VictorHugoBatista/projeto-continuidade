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
    numero: 0,
    slug: "apresentacao",
    titulo: "Apresentação Geral",
    subtitulo:
      "Compreender o passado. Interpretar o presente. Preservar a capacidade de construir o futuro.",
    resumo:
      "O que é o projeto, por que continuidade importa, o que queremos preservar e como enfrentar crises sem perder a capacidade de construir o futuro.",
    estado: "publicado",
  },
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
    slug: "pensamento-critico-analise-historica",
    titulo: "Pensamento Crítico e Análise Histórica",
    resumo:
      "Ensina a investigar sociedades como sistemas históricos: separar fatos de interpretações e avaliar caminhos que preservem a capacidade de reconstrução coletiva.",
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
import { modulo as apresentacao } from "./apresentacao";

/** União dos formatos dos módulos registrados — consumidores usam só os campos comuns. */
export const dadosModulo: Record<string, typeof entropiaSocial | typeof apresentacao> = {
  "entropia-social": entropiaSocial,
  apresentacao: apresentacao,
};
