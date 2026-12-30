# Checklists das dimensões de auditoria

Cada dimensão lista o que avaliar, o que **não** conta como problema e as
evidências típicas a coletar. Use os checklists como piso, não como teto:
ocorrência legítima fora da lista entra normalmente.

Nota para recortes de alvo sem prosa (dados, código, workflow): as dimensões
B e C avaliam apenas o que o alvo declara em texto; se não houver prosa,
registre "nada a aplicar" em vez de forçar ocorrências. A dimensão A aplica-se
pelo confronto com o nível imediatamente acima da hierarquia, e a escolha
fica declarada na seção 11 do relatório.

## A. Integridade conceitual

Avaliar:

- fidelidade às hipóteses e premissas fundamentais do projeto — todo texto
  publicado (integral e camada didática) é confrontado com o Núcleo Teórico
  do seu módulo em `public/pdf/`, sempre;
- os Núcleos Teóricos em si são analisados somente quando o Victor pedir: eles
  são a referência aprovada, e a auditoria padrão os usa como régua, não como
  alvo;
- coerência com os valores do Continuidade e com a identidade declarada em
  `src/data/modulos.ts` (proposta, tagline, subtítulos);
- preservação do equilíbrio entre manutenção, transformação e reconstrução —
  nenhum dos três eixos pode ser silenciado ou sobreposto aos outros;
- ausência de determinismo histórico ou social não fundamentado (ex.: afirmar
  que um colapso é inevitável sem distinção clara entre hipótese e evidência);
- ausência de interpretações ideológicas introduzidas sem justificativa —
  atenção especial a termos carregados que apareceram sem passar pelo texto
  original;
- distinção consistente entre hipóteses, evidências, interpretações e opiniões
  ao longo do texto;
- coerência entre módulos: termos, definições e exemplos usados com o mesmo
  sentido de um módulo ao outro; a ponte para o próximo módulo condiz com o
  que o próximo módulo realmente diz.

Sinal de alerta principal: identificar o momento em que o conteúdo começa a
**defender uma conclusão** em vez de estimular investigação e pensamento
crítico. Compare a promessa do módulo (resumo, pergunta-guia) com o que o
corpo do texto entrega.

Não conta como problema:

- escolhas conceituais aprovadas em PRs anteriores, mesmo que você as julgaria
  diferentes;
- tom opinativo sinalizado como opinião pelo próprio texto.

Evidências típicas: trecho do Núcleo Teórico (`public/pdf/`) contra o trecho
correspondente do integral e da camada didática — a comparação com o núcleo
é obrigatória e vem antes das demais; trecho da camada didática contra trecho
do integral; comparação entre `src/data/*.ts` de módulos diferentes; histórico
da evolução de um termo (ex.: mudanças de vocabulário entre revisões
conceituais).

## B. Qualidade editorial e argumentativa

Avaliar:

- clareza e acessibilidade para o público-alvo (material didático, não paper);
- coesão e progressão dos argumentos — cada seção parte de onde a anterior
  chegou;
- repetições desnecessárias (dentro do módulo e entre módulos);
- contradições internas (uma afirmação em uma seção, outra em outra);
- generalizações excessivas ("toda civilização", "sempre", "nunca" sem qualificação);
- uso inadequado de conceitos (termo técnico empregado com sentido errado);
- afirmações que necessitam de fonte e não a têm;
- linguagem alarmista ou excessivamente acadêmica;
- capacidade de apresentar perspectivas diferentes da adotada pelo texto.

Não confunda preferência estilística com erro editorial: um parágrafo que você
escreveria diferente não é ocorrência. A camada didática passa pela
humanizer-pt-br por regra do AGENTS.md; avalie a camada didática pelos padrões
dessa revisão, e o texto integral pelos padrões de fidelidade (ele não se
edita, então problemas de forma nele são registrados como contexto, não como
correção pendente).

Evidências típicas: citação literal com arquivo e linha; contagem de
repetições do mesmo trecho em lugares diferentes; comparação entre resumo do
hub e corpo do módulo.

## C. Integridade histórica e documental

Avaliar:

- precisão das informações históricas citadas (datas, eventos, nomes, ordem de
  acontecimentos);
- qualidade e rastreabilidade das fontes: cada afirmação histórica tem origem
  indicada? A origem existe e diz o que o texto afirma?
- contextualização dos acontecimentos (período, lugar, condições);
- separação clara entre fatos documentados e interpretações;
- uso equilibrado de exemplos históricos — um mesmo exemplo usado para tudo é
  fragilidade; exemplos escolhidos só pelo efeito dramático também;
- simplificações de processos complexos que mudam a conclusão que um leitor
  tiraria;
- afirmações sem sustentação documental suficiente.

Regra dura: **nunca invente fonte**. Se você não consegue verificar uma
afirmação histórica, classifique a afirmação como FRAGILIDADE e diga
explicitamente que a auditoria não a verificou — não a "confirme" de memória e
não produza uma citação para sustentá-la. Quando verificar com fontes externas
(websearch), registre quais fontes usou e o que elas efetivamente sustentam.

Evidências típicas: a afirmação publicada contra a fonte real; ausência de
referência onde seria esperada; `integral.md` contra a camada didática quando
os dois contam o mesmo fato de forma diferente.

## D. Qualidade técnica

Avaliar:

- organização da arquitetura (o padrão "dados em `src/data`, página fina em
  `index.astro`, integral em `integral.md`" está sendo seguido nos módulos
  novos?);
- manutenibilidade e legibilidade do código;
- reutilização de componentes (infográficos duplicando lógica que poderia ficar
  em `Figura.astro` ou helpers, por exemplo);
- acessibilidade (contraste, textos alternativos, navegação por teclado,
  hierarquia de títulos);
- responsividade (comportamento em telas estreitas, menu mobile, overflow);
- desempenho (peso de páginas, SVGs, imagens em `public/`);
- segurança (o site é estático; avalie injeção via conteúdo, links externos,
  dependências do `package-lock.json` em idade suspeita);
- tratamento de erros (guards de dados, casos de módulo sem registro em
  `dadosModulo`, âncoras quebradas);
- consistência entre implementação e documentação — o README e o AGENTS.md
  descrevem o processo como ele realmente é? Comandos documentados funcionam?

Verificações concretas que valem sempre executar:

- `npm run build` (build quebrado é ERRO imediato);
- âncoras: os `href` de "ver no texto integral" apontam para `id` reais
  (`grep -o '<h2 id="[^"]*"' dist/...` após o build, como o README instrui);
- registro de módulos: todo `src/pages/modulos/*` aparece em `modulos.ts` e
  vice-versa.

Priorize problemas que dificultam a evolução futura do projeto (adicionar o
módulo 2, trocar a identidade visual) sobre imperfeições localizadas.

Evidências típicas: saída de build, trecho de código com linha, comparação
README/diálogo com a realidade do repositório.

## E. Integridade do desenvolvimento assistido por IA

Investigar o que agentes de IA podem ter introduzido ao longo do processo:

- alterações não solicitadas (conteúdo fora do escopo do PR ou do pedido);
- modificações de sentido durante refatorações — a mudança foi "de forma", mas
  alterou meaning;
- informações inventadas (fatos, fontes, números que não existem no material
  original);
- simplificações indevidas (conteúdo original reduzido a ponto de mudar de
  sentido na camada didática ou nos infográficos);
- duplicação de conteúdo (o mesmo conceito escrito duas vezes com palavras
  diferentes, em módulos ou componentes diferentes);
- perda de requisitos anteriores (algo que existia, foi removido e não há
  registro de decisão aprovada);
- mudanças arquiteturais sem justificativa (padrão trocado sem mensagem de
  commit ou discussão em PR);
- instruções conflitantes entre agentes e documentos (o que o AGENTS.md manda
  conflita com o que outra documentação ou automação assume).

Método: escolha os marcos do histórico (merges de PR), rode `git diff` entre
eles e leia as diferenças de conteúdo com atenção ao sentido, não só à forma.
Committer/autor do commit ajuda a reconstruir qual ferramenta agiu, mas
**nunca atribua responsabilidade a um agente sem evidência** — quando o
histórico não permitir identificar a origem provável, registre a alteração e
declare que a origem é indeterminada.

Não presuma que diferença em relação a material antigo é dano: o projeto
declara no README que a IA participou da redação sob decisão do Victor, e
mudanças aprovadas em PR fazem parte da evolução. O que se investiga é a
mudança **sem justificativa clara**.

Evidências típicas: diff entre marcos, mensagem de commit contra o diff real,
trecho do integral ausente na camada didática sem anotação de corte.
