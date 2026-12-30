# Template do relatório de auditoria

Relatório em Markdown, entregue no chat por padrão. Salvo em arquivo somente
quando o Victor pedir; nesse caso, `auditorias/AAAA-MM-DD--<tema>.md`, único
arquivo novo criado.

Use os títulos numerados exatamente nesta ordem:

```markdown
# Auditoria do Projeto Continuidade — <data e modo>

## 1. Resumo executivo

Veredito em duas ou três frases: estado geral do projeto e o que mais
importa. Em seguida, a contagem de ocorrências por categoria e gravidade
(uma tabela simples serve), ponderada pelo peso — não pela soma.

## 2. Estado geral do projeto

O que o repositório é hoje: módulos publicados e em preparação, arquitetura,
documentação existente, marcos do histórico relevantes para esta auditoria.

## 3. Avaliação de integridade conceitual

## 4. Avaliação editorial e argumentativa

## 5. Avaliação histórica e documental

## 6. Avaliação técnica

## 7. Avaliação do desenvolvimento assistido por IA

## 8. Problemas identificados

## 9. Recomendações priorizadas

## 10. Aspectos positivos que devem ser preservados

## 11. Limitações da própria auditoria
```

As seções 3 a 7 sintetizam cada dimensão em prosa curta, com referências aos
identificadores das ocorrências da seção 8 (ex.: "ver AUD-03"). A seção 9
ordena as recomendações por prioridade real, não por categoria. A seção 10 é
obrigatória mesmo em auditorias com muitas ocorrências. A seção 11 declara,
no mínimo: o que o histórico Git não revela, quais documentos conceituais
estavam (ou não) disponíveis, o que a auditoria não conseguiu verificar e o
julgamento subjetivo que permaneceu.

## Ficha de ocorrência

Cada problema identificado, na seção 8, segue este formato:

```markdown
### AUD-<número sequencial> — <título curto em português, sem código interno>

- **Arquivo e localização:** `src/data/entropia-social.ts`, linhas 40–48
  (para mudanças do histórico, indique também os commits envolvidos)
- **Categoria:** ERRO | RISCO | DIVERGÊNCIA CONCEITUAL | FRAGILIDADE | SUGESTÃO
- **Gravidade:** Crítica | Alta | Média | Baixa
- **Descrição:** o que está errado, em uma ou duas frases diretas.
- **Evidências:** trecho literal, diff, saída de build, fonte consultada.
  Cite o que de fato existe — arquivo, linha, commit, URL.
- **Justificativa:** por que isso é um problema e por que tem essa gravidade.
- **Recomendação:** o que fazer — sem executar nada. Pode incluir um exemplo
  de redação ou de plano de correção, marcado claramente como proposta.
```

Quando a evidência não sustenta uma afirmação completa, escreva dentro da
ocorrência o que é verificado e o que é hipótese (ex.: "verificado: o trecho
sumiu entre os commits X e Y; hipótese não verificável: a remoção foi
deliberada"). Incerteza declarada nunca desabona a auditoria; incerteza
apresentada como fato sim.

## Categorias

- **ERRO** — problema verificável ou contradição objetiva: fato histórico
  incorreto, âncora quebrada, build quebrado, afirmação que o próprio
  documento contradiz.
- **RISCO** — condição que pode comprometer o projeto no futuro: dívida que
  bloqueia o módulo 2, dependência não mantida, processo documentado que não
  é seguido.
- **DIVERGÊNCIA CONCEITUAL** — possível afastamento das premissas
  fundamentais: um eixo (manutenção, transformação, reconstrução) perdendo
  espaço, determinismo sem fundamentação, conclusão sendo defendida onde se
  esperava investigação.
- **FRAGILIDADE** — aspecto que necessita de maior fundamentação ou revisão:
  afirmação sem fonte, exemplo histórico sem contexto, termo sem definição.
- **SUGESTÃO** — melhoria opcional. Gravidade Baixa, sempre.

## Gravidades

- **Crítica** — contradiz premissa fundamental, publica fato inventado, ou
  quebra o site/build. Impede tratar o material como confiável até resolvida.
- **Alta** — pode induzir o leitor a uma conclusão errada, representa perda de
  requisito aprovado, ou bloqueia a evolução planejada.
- **Média** — fundamentação fraca em ponto secundário, inconsistência local,
  dívida técnica real mas contornável.
- **Baixa** — estilo, organização, melhoria opcional. Toda SUGESTÃO é Baixa;
  uma questão estilística nunca passa de Baixa, em qualquer categoria.
