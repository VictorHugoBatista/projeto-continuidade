/**
 * Camada didática do Módulo 0 — Apresentação Geral.
 *
 * Mesmo formato dos demais módulos: este arquivo é o conteúdo didático,
 * sintetiza e ordena o que o texto integral expõe, e cada conceito aponta
 * para a seção correspondente do integral (refIntegral).
 */

export interface Conceito {
  id: string;
  titulo: string;
  /** Síntese didática, em markdown */
  sintese: string;
  definicao?: string;
  /** Frase do próprio texto integral destacada */
  citacao?: string;
  /** Complemento em markdown (listas, desdobramentos) */
  detalhes?: string;
  /** Âncora da seção correspondente no texto integral */
  refIntegral: string;
}

export const modulo = {
  numero: 0,
  slug: "apresentacao",
  titulo: "Apresentação Geral",
  subtitulo:
    "Compreender o passado. Interpretar o presente. Preservar a capacidade de construir o futuro.",
  versao: "Apresentação Geral — revisão · Dezembro de 2026",
  /** PDF original do material, servido em /pdf/ */
  pdf: "/pdf/Projeto_Continuidade_Apresentacao_Geral_Revisado.pdf",
  resumo:
    "O que é o projeto, por que continuidade importa, o que queremos preservar e como enfrentar crises sem perder a capacidade de construir o futuro.",
  perguntaGuia:
    "Como garantir que as transformações do presente não destruam as condições necessárias para construir o futuro?",

  conceitos: [
    {
      id: "o-que-e-o-projeto",
      titulo: "O que é o Projeto Continuidade",
      sintese: `Civilizações surgem, prosperam, atravessam crises e desaparecem ou se transformam. Cada geração recebe conhecimentos, experiências e estruturas das anteriores, acrescenta as suas e repassa o conjunto adiante. O Projeto Continuidade nasce de uma inquietação específica dentro desse processo: **como garantir que as transformações do presente não destruam as condições necessárias para construir o futuro?**`,
      citacao:
        "Queremos compreender como transformar aquilo que construímos sem perder a capacidade de continuar construindo.",
      detalhes: `É uma iniciativa de estudos históricos e futurológicos. Investiga como as sociedades funcionam, por que se deterioram, como enfrentam transformações e o que permite transmitir conquistas às próximas gerações.

O texto é explícito sobre o que o projeto não pretende: congelar a história, preservar todas as instituições ou impedir mudanças.`,
      refIntegral: "o-que-é-o-projeto-continuidade",
    },
    {
      id: "por-que-continuidade",
      titulo: "Por que continuidade",
      sintese: `Tudo o que construímos depende de manutenção, revisão e renovação. Conhecimentos precisam ser transmitidos e questionados; instituições precisam acompanhar as mudanças da sociedade; tecnologias e infraestruturas precisam ser mantidas ou substituídas. A água parada estraga, e as sociedades também podem perder a capacidade de responder ao mundo quando deixam de revisar as próprias estruturas.`,
      citacao:
        "Preservar é manter aquilo que nos permite mudar sem perder a capacidade de continuar.",
      detalhes: `Há um risco concreto por trás do princípio: quando ninguém conduz as mudanças, os problemas acumulados podem impor transformações desordenadas, comprometendo conquistas e capacidades que levaram gerações para ser construídas.

Daí a conclusão do texto: preservar não significa impedir a mudança.`,
      refIntegral: "por-que-continuidade",
    },
    {
      id: "o-que-queremos-preservar",
      titulo: "O que queremos preservar",
      sintese: `Continuidade civilizatória não é sobrevivência humana a qualquer custo, nem manutenção das estruturas existentes por si só. É preservar as condições para uma vida digna e para que as próximas gerações possam aprender, produzir conhecimento, desenvolver cultura, participar da sociedade e construir novos caminhos.`,
      detalhes: `Isso envolve memória, educação, ciência, cultura, instituições, direitos, cooperação e capacidade de reconstrução.

O texto admite mudanças de forma sem hesitar: não precisamos manter tudo como está. Precisamos garantir que aquilo que realmente importa possa continuar existindo, mesmo quando suas formas precisam mudar.`,
      refIntegral: "o-que-queremos-preservar",
    },
    {
      id: "como-pretendemos-fazer",
      titulo: "Como pretendemos fazer isso",
      sintese: `O projeto se desenvolve por meio de estudos, artigos, análises históricas, investigações contemporâneas e exercícios de reflexão sobre possíveis cenários futuros. A proposta é desenvolver pensamento crítico, investigar relações entre sociedades, compreender riscos e avaliar alternativas.`,
      citacao: "Isso inclui questionar as próprias hipóteses do projeto.",
      detalhes: `De novo, o que o projeto não busca: defender uma ideologia, oferecer respostas universais ou prever o futuro.

O uso de inteligência artificial é declarado e delimitado: ela serve como ferramenta de pesquisa, organização e desenvolvimento dos materiais. As inquietações, hipóteses, valores e decisões que orientam a iniciativa pertencem ao seu autor.`,
      refIntegral: "como-pretendemos-fazer-isso",
    },
    {
      id: "responsabilidade-entre-geracoes",
      titulo: "Uma responsabilidade entre gerações",
      sintese: `Cada geração recebe um mundo que não construiu sozinha. A responsabilidade para com ele é de mão dupla: nem preservar tudo o que se recebeu, nem destruir indiscriminadamente o que veio antes. É compreender esse legado, corrigir seus problemas e transmitir às próximas gerações condições para que continuem melhorando aquilo que recebemos.`,
      citacao:
        "Não podemos garantir um futuro perfeito. Podemos, entretanto, trabalhar para que a humanidade não perca a capacidade de construí-lo.",
      refIntegral: "uma-responsabilidade-entre-gerações",
    },
  ],

  principios: [
    "Preservar não significa impedir a mudança.",
    "Preservar é manter aquilo que nos permite mudar sem perder a capacidade de continuar.",
    "Continuidade civilizatória é a preservação das condições para uma vida digna, não a sobrevivência a qualquer custo.",
    "Não precisamos manter tudo como está; precisamos garantir que o que importa possa continuar existindo, mesmo quando suas formas mudam.",
    "O projeto não defende uma ideologia, não oferece respostas universais e não pretende prever o futuro.",
    "As próprias hipóteses do projeto estão sujeitas a questionamento.",
    "A inteligência artificial é ferramenta de pesquisa e organização; as inquietações, hipóteses, valores e decisões pertencem ao autor.",
  ],

  perguntas: [
    "Que transformações do presente, na sua avaliação, mais ameaçam as condições de construir o futuro — e por quê?",
    "Escolha algo que você considera valioso (um conhecimento, uma instituição, um costume). O que significaria preservá-lo sem congelá-lo?",
    "O texto distingue preservar formas de preservar o que importa. Em que casos essa distinção muda o julgamento sobre uma mudança?",
    "Que condições as próximas gerações precisam receber para poder continuar construindo — e corrigindo o que herdarem de nós?",
  ],

  glossario: [
    {
      termo: "Continuidade civilizatória",
      definicao:
        "Preservação das condições que permitem a uma sociedade aprender, produzir conhecimento, manter sua cultura e construir novos caminhos ao longo das gerações.",
    },
    {
      termo: "Futurológico",
      definicao:
        "Relativo ao estudo de possíveis cenários futuros, sem pretensão de prever o que vai acontecer.",
    },
    {
      termo: "Manutenção",
      definicao:
        "Conjunto de ações recorrentes que sustentam, monitoram, reparam ou renovam aquilo que uma sociedade construiu: conhecimentos, instituições, culturas, tecnologias e infraestruturas.",
    },
  ],

  limites: `Esta apresentação expõe intenções, não resultados. Os termos resumidos aqui (continuidade, preservação, manutenção) ainda precisam de critérios observáveis e de confronto com casos concretos, e o próprio texto declara que as hipóteses do projeto devem ser questionadas — inclusive por quem ler.

Outra limitação honesta: uma apresentação geral não substitui a investigação. Ela orienta a leitura dos módulos; os módulos é que testam estas noções contra histórias, riscos e alternativas reais.`,

  ponte: `O módulo 1, **Entropia Social**, parte desta apresentação para o primeiro problema teórico: por que o que depende de cooperação, confiança e conhecimento precisa de manutenção, e o que acontece quando ela falta.`,
};
