/**
 * Camada didática do Módulo 1 — Entropia Social.
 *
 * Este arquivo É o conteúdo didático do módulo. Ele não repete o texto
 * integral: sintetiza, ordena os conceitos por dependência e aponta para
 * a parte correspondente do texto integral (refIntegral).
 *
 * Os gráficos são componentes em src/components/infograficos/, citados
 * aqui pelo nome do arquivo.
 */

export interface Grafico {
  componente: string;
  legenda: string;
}

export interface Conceito {
  id: string;
  titulo: string;
  /** Síntese didática, em markdown */
  sintese: string;
  /** Definição de trabalho, quando o conceito tem uma no texto */
  definicao?: string;
  /** Frase do próprio texto integral destacada */
  citacao?: string;
  graficos?: Grafico[];
  /** Complemento em markdown (listas, desdobramentos) */
  detalhes?: string;
  /** Âncora da seção correspondente no texto integral */
  refIntegral: string;
}

export const modulo = {
  numero: 1,
  slug: "entropia-social",
  titulo: "Entropia Social",
  subtitulo: "A inevitabilidade do desequilíbrio humano",
  versao: "Núcleo teórico — terceira revisão conceitual · Dezembro de 2026",
  /** PDF original do material, servido em /pdf/ */
  pdf: "/pdf/Entropia_Social_Nucleo_Teorico_Terceira_Revisao_Ajustado.pdf",
  resumo:
    "Por que o que depende de cooperação, confiança e conhecimento precisa de manutenção — e o que acontece quando ela falta.",
  perguntaGuia:
    "Como uma sociedade pode reconhecer suas vulnerabilidades, corrigir seus erros e transmitir às próximas gerações a capacidade de continuar existindo?",

  conceitos: [
    {
      id: "entropia-social",
      titulo: "Entropia social — o problema",
      sintese: `O corpo humano só se mantém saudável com trabalho recorrente: alimentação, descanso, prevenção. As sociedades funcionam igual — educação, infraestrutura, saúde pública, confiança e instituições **não se conservam sozinhos**. O que parece estável costuma ser o resultado de um trabalho que deixou de ser percebido.`,
      definicao: `**Entropia social:** metáfora analítica para a perda de organização, cooperação e capacidade de coordenação quando mecanismos de sustentação se tornam insuficientes.`,
      citacao: "O equilíbrio não é uma conquista definitiva. É um trabalho que nunca termina.",
      detalhes: `Três ressalvas que o texto faz questão de marcar desde a introdução:

- A entropia é **metáfora**, não física: ninguém afirma que sociedades obedeçam às leis da termodinâmica.
- **Colapso não é inevitável** — e crises podem, em certos contextos, produzir novas capacidades.
- Manutenção não significa conservar tudo: o critério para preservar, reformar ou remover é a função, os efeitos, a quem serve e a capacidade de correção — nunca a idade de uma instituição.`,
      refIntegral: "introdução--a-manutenção-daquilo-que-construímos",
    },
    {
      id: "individuo-e-coletivo",
      titulo: "Indivíduo e coletivo — a tensão permanente",
      sintese: `A individualidade permite autonomia, criatividade e inovação; a coletividade permite proteção mútua e realizações além da capacidade de qualquer pessoa isolada. Os dois lados **precisam um do outro e permanecem em conflito** — e não existe solução definitiva para essa tensão, apenas administração.`,
      graficos: [
        {
          componente: "TensaoIndividuoColetivo",
          legenda:
            "A tensão indivíduo × coletivo. O desafio político não é eliminar nenhum dos lados: é construir regras e incentivos que limitem danos e distribuam responsabilidades.",
        },
      ],
      detalhes: `Dois pontos que o texto destaca:

- Não é preciso supor que a ganância desaparecerá com o progresso: estratégias de obtenção de vantagem persistem mesmo em sociedades organizadas.
- O problema começa quando a disputa deixa de reconhecer legitimidade ao adversário e passa a tratá-lo como **inimigo a ser eliminado**. O objetivo não é eliminar conflitos, mas impedir que destruam as condições de convivência.`,
      refIntegral: "1-o-indivíduo-e-o-coletivo--uma-tensão-permanente",
    },
    {
      id: "deterioracao-acumulada",
      titulo: "Como a deterioração se acumula",
      sintese: `A deterioração raramente tem causa única: resulta da combinação de incentivos mal desenhados, concentração de poder, desigualdade e perda de confiança. Pequenas falhas ficam invisíveis enquanto a estrutura funciona; quando se acumulam ou se conectam, produzem **efeitos sistêmicos**.`,
      definicao: `**Deterioração:** processo observável pelo qual uma capacidade, instituição ou relação perde eficácia, legitimidade, confiabilidade, alcance ou capacidade de correção.`,
      citacao:
        "A deterioração pode tornar-se lucrativa quando ganhos são concentrados e custos transferidos à coletividade. Isso não exige uma conspiração coordenada.",
      graficos: [
        {
          componente: "CicloDeterioracao",
          legenda:
            "O ciclo de retroalimentação da deterioração. Ele não é uma sequência inevitável: transparência, imprensa livre, auditorias, alternância de poder, proteção a denunciantes e justiça independente podem interromper ou inverter partes do circuito.",
        },
        {
          componente: "CicloVirtuoso",
          legenda:
            "O ciclo espelhado: o mesmo princípio de retroalimentação que aprofunda a deterioração pode sustentar a recuperação.",
        },
      ],
      detalhes: `A desigualdade aparece aqui de um ângulo menos óbvio: não é apenas diferença de renda, mas **distribuição desigual da dependência** em relação às instituições. Quem consegue substituir serviços coletivos por alternativas privadas fica menos motivado a sustentá-los — quem depende deles fica exposto quando eles se deterioram.`,
      refIntegral: "2-como-a-deterioração-se-acumula",
    },
    {
      id: "sucesso-e-esquecimento",
      titulo: "O sucesso e o esquecimento da manutenção",
      sintese: `Existe uma deterioração que nasce do próprio sucesso. Uma sociedade controla uma doença, amplia o saneamento, constrói uma rede de proteção — e, com o tempo, o trabalho que sustenta a conquista **deixa de ser percebido**. A infraestrutura fica invisível; quando a vigilância e o investimento desaparecem, problemas antigos retornam.`,
      graficos: [
        {
          componente: "AmnesiaSucesso",
          legenda: "A sequência da amnésia do sucesso: cada etapa é confortável, e nenhuma delas parece um erro no momento em que acontece.",
        },
        {
          componente: "Serra",
          legenda:
            "O gráfico em serra: estabilidade e desenvolvimento atravessados por desgaste, crise, reparação e reorganização. Não é uma lei histórica — é uma imagem para lembrar que ganhos exigem manutenção e que a recuperação nunca é garantida.",
        },
      ],
      detalhes: `Uma mesma crise pode produzir perdas coletivas imediatas, ganhos para setores específicos e recuperação no longo prazo — resultados que coexistem. As perguntas corretas são: **quem absorve os custos, quem captura os benefícios, quais capacidades são destruídas ou criadas, e em que período cada efeito se manifesta.**`,
      refIntegral: "o-sucesso-e-o-esquecimento-da-manutenção",
    },
    {
      id: "manutencao",
      titulo: "Manutenção: quatro operações",
      sintese: `Manter uma sociedade não significa congelá-la. Preservar por hábito pode ser tão destrutivo quanto demolir por impulso. A pergunta central é sempre: **que função essa estrutura cumpre, a quem serve, quais custos produz — e existem formas melhores de cumprir sua finalidade?**`,
      graficos: [
        {
          componente: "OperacoesManutencao",
          legenda:
            "As quatro operações de manutenção. Nenhuma é receita universal: todas exigem avaliação histórica, participação e atenção às consequências.",
        },
        {
          componente: "ArvoreContinuidade",
          legenda:
            "A analogia da árvore para pensar o que é transitório e o que sustenta a continuidade. O texto declara seu limite: sociedades não são organismos com vontade única — grupos distintos podem discordar legitimamente sobre quais raízes preservar e quais galhos cortar.",
        },
      ],
      detalhes: `Uma sociedade não é resiliente apenas porque suas estruturas centrais sobrevivem — **se essa sobrevivência depende do abandono de parcelas da população**. A continuidade digna protege pessoas, direitos e condições materiais de vida, não apenas edifícios institucionais ou a permanência de um regime.`,
      refIntegral: "3-manutenção-correção-e-transformação",
    },
    {
      id: "pendulo-e-perfeicao",
      titulo: "O pêndulo e a ilusão da perfeição",
      sintese: `Sociedades oscilam: quando um interesse domina demais, surgem forças de reação. Mas **a alternância, por si só, não é autocorreção** — a reação pode reparar um excesso ou criar outro. Para que haja aprendizado, são necessários mecanismos que permitam reconhecer erros, contestar decisões, limitar poder e negociar divergências.`,
      graficos: [
        {
          componente: "Pendulo",
          legenda:
            "O pêndulo político: o movimento de vaivém não garante correção. O conflito não é sinal de fracasso — pode revelar tensões ocultas — mas também pode ser silenciado sob uma estabilidade aparente.",
        },
      ],
      detalhes: `A autocorreção pode falhar em três graus, e o texto os distingue:

1. **Reconhecimento sem coordenação** — todos veem a falha, mas não conseguem acordar sobre prioridades e medidas.
2. **Percepções incompatíveis** — os grupos deixam de compartilhar até um diagnóstico mínimo.
3. **Negação ou invisibilidade** — sinais são ignorados ou ocultados, por interesse, medo ou propaganda.

A polarização se torna especialmente perigosa quando transforma divergência factual em identidade de grupo: admitir um erro passa a parecer trair a própria comunidade, e a sociedade perde a capacidade de atualizar crenças em conjunto. E a busca por uma sociedade perfeita tem seu próprio risco: transformar o ideal em justificativa para impor uma ordem incontestável. Nenhuma ideologia deve ficar acima da revisão.`,
      refIntegral: "4-o-pêndulo-e-a-ilusão-da-perfeição",
    },
    {
      id: "memoria-e-transmissao",
      titulo: "Memória e transmissão do conhecimento",
      sintese: `Uma civilização não depende apenas do que sabe, mas da capacidade de **transmitir, interpretar, ensinar e ampliar** o conhecimento. Arquivos e bibliotecas não bastam: conhecimento técnico exige prática, ciência exige comunidades de investigação, e saberes locais podem depender de transmissão oral entre gerações.`,
      detalhes: `- A escrita amplia preservação e circulação, mas não torna a oralidade inferior — não existe hierarquia simples entre meios de guardar memória. A questão é criar **redundância** entre eles.
- Conhecimento se perde mesmo quando os documentos sobrevivem: sem pessoas capazes de interpretar, operar, ensinar e reproduzir, o registro fica inacessível.
- Educação, universidades, arquivos, museus, bibliotecas e redes científicas são **infraestruturas de continuidade** — sua importância aparece principalmente nas crises, quando a capacidade de reparar e adaptar pode valer mais que recursos materiais.`,
      refIntegral: "5-memória-e-transmissão-do-conhecimento",
    },
    {
      id: "o-que-continua",
      titulo: "O que continua? As dimensões da continuidade",
      sintese: `Impérios desaparecem enquanto línguas, práticas e instituições continuam em outras configurações. O paradoxo do Barco de Teseu formula a pergunta: se as partes de uma sociedade são substituídas gradualmente, quando ela deixa de ser a mesma? Talvez **transformação seja muito mais frequente do que desaparecimento absoluto** — e por isso é preciso distinguir dimensões que sobrevivem em ritmos diferentes.`,
      graficos: [
        {
          componente: "DimensoesContinuidade",
          legenda:
            "As cinco dimensões de continuidade, da mais exposta à mais duradoura. Um Estado pode sobreviver enquanto sua população perde segurança e direitos; uma cultura pode persistir apesar da dissolução de seu Estado.",
        },
      ],
      definicao: `**Resiliência civilizacional:** capacidade distribuída de resistir, manter funções essenciais, adaptar-se, recuperar-se e aprender, protegendo a dignidade humana.`,
      detalhes: `A resiliência é **distribuída** — depende de governos, comunidades, infraestrutura, ciência, educação e indivíduos; nenhum centro é infalível ou suficiente. Preparar crises não é prometer prever tudo: é identificar dependências, preservar redundâncias, treinar respostas e deixar às próximas gerações ferramentas para problemas que não conseguimos antecipar. A referência a Hari Seldon, de *Fundação*, é essa ambição prudente: preparar a sociedade para atravessar o futuro, não determinar o futuro por ela.

**Sobrevivência política não é continuidade digna.** A dignidade não é um adorno posterior à resiliência: é critério para decidir que tipo de continuidade merece ser protegida.`,
      refIntegral: "6-uma-civilização-capaz-de-aprender",
    },
  ],

  principios: [
    "O equilíbrio social é construído e precisa de manutenção.",
    "A individualidade e a coletividade são interdependentes e permanecem em tensão.",
    "A deterioração pode ser gradual, cumulativa e retroalimentada; seus mecanismos precisam ser demonstrados, não presumidos.",
    "O sucesso pode esconder o trabalho necessário para sua continuidade.",
    "Manutenção não é imobilidade: preservar, reparar, transformar e eliminar são operações distintas.",
    "O conflito pode revelar problemas, mas não produz correção automaticamente.",
    "A autocorreção depende de informação, reconhecimento, coordenação e instituições contestáveis.",
    "Nenhuma ideologia ou instituição deve estar acima da revisão.",
    "Memória inclui registros, práticas, oralidade, contexto e pessoas capazes de transmitir conhecimento.",
    "Resiliência é multidimensional, distribuída e deve proteger a dignidade humana.",
    "A continuidade do Estado, das instituições, da sociedade, da cultura e da civilização são dimensões relacionadas, mas distintas.",
    "Preparar o futuro é ampliar a capacidade de escolha e aprendizado das próximas gerações.",
  ],

  perguntas: [
    "Escolha uma estrutura que você considera estável (um serviço, uma instituição, um costume). Que trabalho recorrente a sustenta? Quem faz esse trabalho, e quem percebe que ele existe?",
    "O texto diz que a deterioração pode se tornar lucrativa sem conspiração. Você consegue identificar um mecanismo em que os custos de uma decisão são pagos por outras pessoas, em outro tempo ou lugar?",
    "Qual é a diferença entre alternância de poder e autocorreção? Que mecanismos fazem falta para que a primeira se converta na segunda?",
    "Se as cinco dimensões de continuidade sobrevivem em ritmos diferentes, o que significaria dizer que uma civilização “terminou”? Que critério você usaria — e ele protegeria a dignidade das pessoas?",
  ],

  glossario: [
    {
      termo: "Entropia social",
      definicao:
        "Metáfora analítica para a perda de organização, cooperação e capacidade de coordenação quando mecanismos de sustentação se tornam insuficientes.",
    },
    {
      termo: "Deterioração",
      definicao:
        "Processo observável pelo qual uma capacidade, instituição ou relação perde eficácia, legitimidade, confiabilidade, alcance ou capacidade de correção.",
    },
    {
      termo: "Manutenção",
      definicao:
        "Conjunto de ações recorrentes que sustentam, monitoram, reparam ou renovam capacidades, serviços, regras e relações necessárias à vida coletiva.",
    },
    {
      termo: "Autocorreção",
      definicao:
        "Capacidade de detectar falhas, permitir contestação, coordenar respostas e alterar práticas ou instituições sem produzir danos desproporcionais.",
    },
    {
      termo: "Resiliência civilizacional",
      definicao:
        "Capacidade distribuída de resistir, manter funções essenciais, adaptar-se, recuperar-se e aprender, protegendo a dignidade humana.",
    },
    {
      termo: "Continuidade civilizacional",
      definicao:
        "Transmissão e reprodução adaptativa de capacidades, conhecimentos, práticas e formas de cooperação, mesmo quando estruturas políticas mudam.",
    },
    {
      termo: "Colapso",
      definicao:
        "Perda abrupta ou cumulativa de funções centrais; deve ser definido em relação à unidade observada e às funções cuja continuidade está sendo examinada.",
    },
  ],

  limites: `Este módulo é uma base de trabalho, não uma teoria fechada. A analogia orgânica pode sugerir unidade excessiva onde existem grupos em conflito; a ideia de deterioração pode ficar circular se qualquer mudança indesejada for tratada como prova de entropia social. As definições são **provisórias** e ainda não respondem como medir confiança, legitimidade ou continuidade — isso exige indicadores observáveis e comparações históricas. Também restam contraexemplos a estudar: crises que fortalecem instituições, adaptações sem colapso, estruturas que persistem com manutenção limitada. A própria teoria deve permanecer sujeita à contestação que recomenda.`,

  ponte: `O desenvolvimento seguinte confronta estas hipóteses com sociologia, história, economia institucional, ciência política, teoria dos sistemas e estudos de risco — nos **cadernos de fundamentação e estudos de caso**, que serão o próximo módulo do projeto.`,
};
