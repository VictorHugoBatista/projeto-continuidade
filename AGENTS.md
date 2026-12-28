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

Por quê: a `main` publica o site automaticamente (deploy do GitHub Pages a
cada push) e é o registro histórico do material. Direto nela, não há revisão.

## Fluxo padrão

```bash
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

## Estado da proteção técnica

A proteção de branch da `main` ainda não está ativa no GitHub (plano
gratuito em repositório privado — ver decisão pendente). **Esta regra vale
mesmo sem bloqueio técnico no servidor**: é contratual, não decorativa.
