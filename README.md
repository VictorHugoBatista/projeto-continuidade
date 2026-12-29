# Projeto Continuidade

<p align="center">
  <img src="public/logo.png" alt="Marca do Projeto Continuidade: lupa sobre um globo" width="180" />
</p>

**Estudos históricos e futurológicos sobre continuidade civilizatória.**

Site estático de material didático em módulos. Cada módulo tem duas camadas de
leitura:

- **Modo didático** — conceitos na ordem de dependência, infográficos,
  glossário, perguntas de estudo e a pergunta-guia do módulo.
- **Texto integral** — a versão completa e fiel do material original.

A camada didática não substitui o texto integral: as duas são complementares e
compartilham a mesma fonte (o módulo didático aponta, com âncoras, para cada
parte do integral).

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento em localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve a versão gerada
```

## Como acrescentar um módulo

1. Crie a pasta `src/pages/modulos/<slug>/` copiando o padrão de um módulo
   existente, com dois arquivos:
   - `integral.md` — texto integral, com frontmatter `layout` e `modulo`.
   - `index.astro` — camada didática, montada a partir de um arquivo de dados.
2. Crie `src/data/<slug>.ts` com o conteúdo didático (conceitos, gráficos,
   glossário, perguntas, princípios, ponte para o próximo módulo).
3. Registre o módulo em `src/data/modulos.ts` — o hub (página inicial) lê
   essa lista e nada mais precisa mudar.

As âncoras de "ver no texto integral" dependem dos `id` gerados por
slugificação nos títulos do `integral.md`; após o primeiro build, confira os
`href` gerados contra os `id` reais (`grep -o '<h2 id="[^"]*"' dist/...`).

## Onde vive cada coisa

```
src/
├── data/
│   ├── modulos.ts            registro de módulos + identidade do projeto
│   └── entropia-social.ts    conteúdo didático do módulo 1
├── layouts/                  Base (site), ModuloIntegral (texto completo)
├── components/
│   ├── Cabecalho.astro / Rodape.astro
│   └── infograficos/         Figura + 8 gráficos em SVG/CSS revisáveis
├── pages/
│   ├── index.astro           hub do projeto
│   └── modulos/entropia-social/
│       ├── index.astro       modo didático do módulo 1
│       └── integral.md       texto integral do módulo 1
└── styles/global.css         identidade visual (paleta, tipografia, blocos)
```

## Estado

- Módulo 1 — *Entropia Social* (terceira revisão conceitual, Dezembro de 2026):
  **publicado** como protótipo; o conteúdo é provisório e será substituído
  pela versão definitiva quando esta existir.
- Módulo 2 — *Pensamento Crítico e Análise Histórica*: plano preliminar;
  slot reservado no hub.

## Fluxo editorial

Contribuição de conteúdo segue `AGENTS.md`: branch, PR e aprovação. Todo
conteúdo novo de prosa passa pela skill
[humanizer-pt-br](https://github.com/mackswendhell/humanizer-pt-br)
antes do PR, que remove padrões de escrita de IA do texto em português.

## Sobre a autoria

O texto do projeto foi escrito com a ajuda de IA (GPT). Os conceitos e a
filosofia são de Victor Hugo Batista; a IA participou da redação e da revisão
de forma, sob decisão dele sobre o que entra e o que sai. Cada módulo declara
a versão do material de que deriva.

## Licenças

- **Código do site** (componentes, estilos, scripts, workflow): [MIT](LICENSE).
- **Conteúdo dos módulos** (textos, infográficos, material didático):
  [CC BY-SA 4.0](LICENSE-CONTENT.md) — compartilhar e adaptar com atribuição
  ao projeto, mantendo a mesma licença nos derivados.
