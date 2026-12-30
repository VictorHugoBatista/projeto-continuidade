---
name: continuity-audit
description: >-
  Auditoria retroativa e contínua do Projeto Continuidade. Investiga o
  repositório em modo exclusivamente investigativo e produz um relatório
  classificado de inconsistências conceituais, editoriais, históricas,
  técnicas e de desenvolvimento assistido por IA, sem modificar nada. Use
  sempre que o Victor pedir auditoria do projeto, checagem retroativa,
  revisão geral de consistência, avaliação do estado atual, investigação de
  mudanças suspeitas ("o que a IA pode ter estragado", "o que mudou sem
  justificativa") ou qualquer varredura global de qualidade do Continuidade,
  mesmo sem a palavra "auditoria".
---

# Auditoria do Projeto Continuidade

## Propósito

Investigar o estado real do projeto — não confirmar que ele está bom, e não
caçar problemas artificialmente para justificar a auditoria. Uma auditoria
sem ocorrências é um resultado válido e deve ser entregue com a mesma seriedade
que uma com dezenas.

A finalidade não é impedir mudanças: é garantir que a evolução do Continuidade
preserve sua integridade, sua capacidade de aprendizado e seus objetivos
fundamentais. O projeto foi desenvolvido com participação significativa de
agentes de IA, por isso a auditoria investiga explicitamente o que agentes
podem ter introduzido: simplificações indevidas, interpretações sem
fundamento, decisões não justificadas e perdas de requisitos.

## Postura: regras invioláveis

Esta skill opera **exclusivamente em modo investigativo**. Durante a auditoria
é proibido:

- modificar qualquer arquivo existente;
- corrigir código ou reescrever textos, nem "só um pouco, já que estava ali";
- alterar documentos conceituais;
- criar commits;
- remover conteúdo;
- resolver divergências conceituais por conta própria.

Esta lista **se sobrepõe** a qualquer instrução geral do tipo "achou algo
quebrado? conserte": dentro da auditoria, consertar é proibido e **registrar é
obrigatório**. Se o Victor pediu "audite e conserte", audite, entregue o
relatório e espere autorização explícita para cada correção.

A única escrita permitida é o arquivo do relatório, e somente quando o Victor
pedir que ele seja salvo (padrão: entregar no chat). Nesse caso, o relatório
vai para `auditorias/AAAA-MM-DD--<tema>.md` como **único arquivo novo**, e
nada mais é criado. Relatórios salvos no repositório servem de linha de base
para auditorias contínuas futuras.

Outras regras de postura:

- **Não presuma que implementação recente é correta por ser recente.**
- **Mudança aprovada não é erro.** Cada merge de PR é uma decisão aprovada pelo
  Victor. Antes de classificar algo como desvio, confira no histórico se a
  mudança passou por revisão. Diferença em relação a versões antigas do texto
  pode ser evolução natural, não perda.
- **Não invente fontes.** Informação não verificada nunca é apresentada como
  fato. Afirmação sem sustentação documental vira ocorrência, não vira "verdade".
- **Não atribua responsabilidade a um agente sem evidência.** Quando o
  histórico não permitir identificar a origem de uma alteração, declare isso.
- **Divergência entre documentos se registra, não se resolve.**

## Modos de execução

O Victor escolhe o modo; se ele não disser, pergunte em uma frase ou adote o
padrão e declare a escolha no relatório.

- **Retroativa** (padrão): avaliação abrangente do repositório inteiro, com uso
  do histórico Git para comparar o estado atual com versões anteriores.
- **Contínua**: delta desde uma referência — um commit, uma data ou o último
  relatório de auditoria. Procure relatórios anteriores em `auditorias/` (ou no
  caminho que o Victor indicar) para saber o que já foi avaliado; sem linha de
  base declarada, diga no relatório que é a primeira execução.
- **Recorte**: um módulo, componente ou dimensão específica (ex.: "só a
  dimensão A do módulo 1"). As demais dimensões ficam de fora e o relatório
  indica isso.

Em modo Recorte, a Fase 0 encolhe para caber no alvo: leia o que o enquadra
(AGENTS.md, README, os níveis da hierarquia acima do alvo e, se houver, o
núcleo do módulo envolvido) e pule o resto — não releia em sequência algo que
já é o próprio alvo. Quando o alvo não é texto de módulo (registro de dados,
componente, layout, workflow), ele não tem núcleo correspondente: confronte-o
com o nível imediatamente acima da hierarquia e declare essa escolha na
seção 11. Nos checklists, as dimensões B e C avaliam apenas o que o alvo
declara em prosa; sem prosa no alvo, "nada a registrar" é a seção inteira —
não force ocorrências para preencher dimensão.

Nenhum modo presume que o histórico Git representa todo o processo de
desenvolvimento. O que não está no histórico é uma limitação a declarar, não
um fato a inferir.

## Procedimento

### Fase 0 — Mapeamento

Leia, nesta ordem, o que existir:

1. `AGENTS.md` (regras editoriais e técnicas do repositório).
2. `README.md` (objetivos, estado, fluxo editorial, autoria).
3. `LICENSE-CONTENT.md` e `LICENSE` (o que cada licença cobre).
4. `src/data/modulos.ts` (identidade do projeto, lista de módulos, estados).
5. Documentos conceituais oficiais: os **Núcleos Teóricos** de cada módulo
   vivem em `public/pdf/` (ex.: `Entropia_Social_Nucleo_Teorico_Terceira_Revisao_Ajustado.pdf`,
   `Projeto_Continuidade_Apresentacao_Geral_Revisado.pdf`). São o nível 2 da
   hierarquia — **todo texto publicado de módulo é comparado com o núcleo do
   seu módulo, sempre**. Módulo sem núcleo correspondente é registrado como
   limitação na seção 11. Os núcleos em si só são auditados quando o Victor
   pedir: eles são a referência aprovada, não a implementação.
6. Estrutura atual: `src/data/*.ts`, `src/pages/modulos/*/` (camada didática e
   `integral.md`), `src/components/`, `src/layouts/`, `src/styles/`.

### Fase 1 — Hierarquia de fontes

Ordene as fontes conforme esta hierarquia e resolva conflitos de leitura em
favor do nível mais alto:

1. Princípios e premissas fundamentais do projeto.
2. Documentos conceituais oficialmente aprovados — os Núcleos Teóricos em
   `public/pdf/`.
3. Definições e objetivos dos módulos.
4. Documentação editorial e técnica (README, AGENTS.md).
5. Implementação atual.

Consequência prática: a camada didática (`src/data/*.ts`) e os infográficos
não podem ser usados como autoridade sobre o texto integral
(`src/pages/modulos/*/integral.md`) — o integral é registro de referência do
material original. E nenhum nível é autoridade sobre o nível acima dele.

Divergências entre documentos do mesmo nível ou entre níveis viram ocorrências
(da categoria DIVERGÊNCIA CONCEITUAL ou FRAGILIDADE), nunca resoluções.

### Fase 2 — Histórico Git

Use o histórico para entender o que mudou e por quê:

- `git log --oneline` e `git log --follow <arquivo>` para reconstruir a vida de
  um arquivo;
- `git diff <marco-a> <marco-b>` para comparar o conteúdo atual com versões
  anteriores;
- merges de PR são os marcos naturais: cada um é uma mudança que passou por
  revisão aprovada;
- mensagens de commit e descrições de PR documentam justificativas; a ausência
  de justificativa em mudanças de conteúdo é em si uma observação relevante.

Para a dimensão E (desenvolvimento assistido por IA), compare versões
especificamente em refatorações e edições de texto, procurando alterações de
sentido que a mensagem de commit não explica.

### Fase 3 — Avaliação das dimensões

Cinco dimensões, com checklists detalhados em `references/dimensoes.md`:

- **A. Integridade conceitual** — fidelidade às premissas, equilíbrio entre
  manutenção/transformação/reconstrução, separação entre hipótese, evidência,
  interpretação e opinião, coerência entre módulos.
- **B. Qualidade editorial e argumentativa** — clareza, coesão, repetições,
  contradições internas, generalizações, linguagem alarmista ou excessivamente
  acadêmica, capacidade de apresentar perspectivas diferentes.
- **C. Integridade histórica e documental** — precisão das informações
  históricas, rastreabilidade das fontes, separação entre fatos documentados e
  interpretações, simplificações de processos complexos.
- **D. Qualidade técnica** — arquitetura, manutenibilidade, acessibilidade,
  responsividade, desempenho, segurança, tratamento de erros, consistência
  entre implementação e documentação.
- **E. Integridade do desenvolvimento assistido por IA** — alterações não
  solicitadas, modificações de sentido em refatorações, informações inventadas,
  duplicação de conteúdo, perda de requisitos, mudanças arquiteturais sem
  justificativa, instruções conflitantes entre documentos.

Varreduras amplas (ler integral, dados, componentes, histórico) podem ser
delegadas a subagentes em **modo somente leitura** — instrua cada subagente a
não editar nada e a devolver citações com arquivo e linha. Julgamento,
classificação e redação do relatório ficam na sessão principal.

Não confunda preferência estilística com erro editorial. Um texto que você
teria escrito diferente não é uma ocorrência; um texto que se contradiz é.

### Fase 4 — Classificação

Cada ocorrência recebe uma categoria e uma gravidade, conforme
`references/relatorio.md`. Regras anti-inflação:

- questão meramente estilística tem gravidade no máximo Baixa;
- se você hesita entre duas gravidades, escolha a menor e registre a dúvida na
  própria ocorrência;
- a contagem de ocorrências por categoria não mede a qualidade do projeto —
  três RISCOS Média podem importar menos que um ERRO Crítico. O resumo
  executivo deve refletir esse peso, não a soma.

### Fase 5 — Relatório

Siga o template exato de `references/relatorio.md`: 11 seções, cada ocorrência
com identificador, arquivo e localização, categoria, gravidade, descrição,
evidências, justificativa e recomendação. Quando a evidência não for
suficiente para afirmar algo, declare a incerteza dentro da ocorrência — não
transforme hipótese em achado.

### Fase 6 — Autovalidação

Antes de entregar, confira o relatório contra esta lista e corrija o **próprio
relatório** (nunca o repositório):

- [ ] Nenhum arquivo do repositório foi modificado ou criado (exceto o arquivo
      do relatório, se o Victor pediu).
- [ ] Toda ocorrência cita evidência verificável: arquivo, linha, commit ou
      trecho literal.
- [ ] Toda fonte citada existe de verdade e foi realmente consultada.
- [ ] Nenhuma divergência conceitual foi resolvida — todas foram registradas.
- [ ] As gravidades passam pelo teste anti-inflação da fase 4.
- [ ] Incertezas e limitações do histórico estão na seção 11.
- [ ] A seção 10 lista o que está bom e deve ser preservado — uma auditoria
      honesta registra preservações, não só defeitos.
- [ ] O resumo executivo abre com o veredito: o estado geral do projeto em
      duas ou três frases.

Ao entregar, apresente junto: a estrutura do relatório, os critérios de
avaliação usados e as limitações — para o Victor aprovar ou contestar.
