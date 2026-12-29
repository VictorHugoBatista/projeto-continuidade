# AGENTS.md — Regras para agentes de IA neste repositório

Instruções obrigatórias para qualquer agente (Codex, Claude, Copilot e
semelhantes) trabalhando no Projeto Continuidade.

## Regra principal: nada vai para a `main` diretamente

- **Nunca faça push direto na `main`.** Nenhum commit, nenhum merge local.
- Toda alteração nasce em uma **branch própria**, criada a partir da `main`
  atualizada, com nome descritivo em inglês kebab-case e prefixo por tipo:
  `feature/`, `fix/` ou `chore/`.
- Abra sempre um **pull request** para a `main` (`gh pr create`) com descrição
  do que muda, o que foi verificado e o que o humano precisa conferir.
- **Espere a aprovação do Victor antes de qualquer merge.** Se o PR não foi
  aprovado, ele continua aberto — não insista, não faça merge por conta
  própria e não reabra o assunto a cada mensagem.
- Nada de `push --force`, reescrita de histórico compartilhado ou exclusão de
  branches remotas sem pedido explícito.
- **Um PR aberto por sessão. Toda mudança nova entra nele.** Se já existe um
  PR aberto originado desta sessão, é proibido abrir outro: antes de qualquer
  `gh pr create`, verifique os PRs abertos (`gh pr list --state open`) e, se
  houver um desta sessão, troque para a branch dele e adicione os commits lá,
  com push e descrição atualizada. Abra PR separado **somente** quando o
  Victor pedir explicitamente ou quando o assunto claramente não pertencer ao
  PR existente — e nesse caso proponha o PR novo antes de criar. Isso vale
  inclusive para mudanças de assuntos diferentes pedidas em sequência: a
  regra é consolidar no PR aberto, não fragmentar a fila de revisão dele.

Por quê: a `main` publica o site automaticamente (deploy do GitHub Pages a
cada push) e é o registro histórico do material. Direto nela, não há revisão.

## Fluxo padrão

```bash
# antes de criar PR novo: se já houver PR aberto desta sessão, use a branch dele
gh pr list --state open
git checkout main && git pull
git checkout -b feature/nome-da-alteracao
# ... trabalho, commits pequenos e descritivos ...
git push -u origin feature/nome-da-alteracao
gh pr create --base main
# pare aqui. O Victor revisa e aprova; o merge é feito após a aprovação dele.
```

## Conteúdo deste projeto

- O texto dos módulos é material didático em revisão: alterações no conteúdo
  (`src/data/*.ts`, `src/pages/modulos/*/integral.md`) são **alterações de
  conteúdo**, precisam de revisão do Victor sempre.
- Infográficos e texto integral vivem em código versionado; não substitua
  conteúdo existente por novo sem explicitar a mudança no PR.
- Antes de abrir o PR, rode `npm run build` localmente e conserte o que
  quebrar. PR com build quebrado não se abre.

## Revisão automática do PR

Todo PR criado nesta sessão é revisado pelo próprio agente antes de ficar
aguardando o Victor — nunca se entrega um PR que o agente sabe com defeito.

- Revise `gh pr diff` arquivo por arquivo e o resultado dos checks.
- Confira: arquivos fora do escopo, links e âncoras afetados pelas mudanças,
  corpo do PR condizente com o diff e build local passando.
- Publique o resultado como comentário no PR: o que foi revisado, o que está
  bom e o que merece atenção do Victor.
- Problema achado nessa revisão se conserta no mesmo PR antes de qualquer
  aviso — inclusive problemas introduzidos pelo próprio PR.

## O texto integral não se edita

Os arquivos `src/pages/modulos/*/integral.md` são transcrição do material
original e funcionam como registro de referência do projeto. Nenhum agente
altera, reformata ou "melhora" esse texto — nem para humanizar, nem para
corrigir digitação ou pontuação. Correção nele só quando o Victor pedir
explicitamente; nesse caso, o PR cita o trecho alterado. A revisão da
humanizer-pt-br se aplica à camada didática, nunca ao integral.

## Regra editorial: humanização obrigatória

Todo **novo conteúdo de prosa** do projeto passa pela skill
`humanizer-pt-br` antes de entrar em PR. Aplicam-se a módulos didáticos
(`src/data/*.ts`), legendas de infográfico, perguntas de estudo, textos do
hub, README e descrições de PR que expliquem conteúdo. O texto integral fica
de fora por regra própria (seção acima).

Como usar: a skill está instalada em `~/.claude/skills/humanizer-pt-br`
(fonte: https://github.com/mackswendhell/humanizer-pt-br). Peça ao agente:
"Use a skill humanizer-pt-br para revisar este texto" ou gatilhos como
"humanizar texto" / "remover IA". O agente deve carregar a skill, aplicar os
25 padrões de escrita de IA (vocabulário típico, paralelismo negativo, regra
dos três, travessões em excesso, ganchos dramáticos, conclusões genéricas) e
reportar o que mudou no PR.

Escopo: o gate vale para prosa publicada no site. Código, CSS, SVGs e
mensagens operacionais triviais (merge, rebase) não precisam passar por ela.

Critério de saída: a skill pontua o texto em cinco dimensões (0–50). Abaixo
de 35, o texto volta para nova revisão antes de ir a PR.

## Estado da proteção técnica

O repositório é público e a proteção da `main` está ativada no GitHub: push
direto é bloqueado (inclusive para administradores) e o merge exige o check
de build, que roda em todo PR. A regra acima continua valendo como contrato,
agora com bloqueio técnico de fato.
