# Plano de protótipos — `fase-6-refino-visual`

## Precedência vigente — DT-33, 29/11/2026

Confirmado via `question`: os 12 HTMLs aprovados desta change são a fonte definitiva de apresentação, responsividade, estados e interações visuais no Apply. PNGs, Figma e README visual são apenas a origem histórica da geração descrita abaixo; não podem orientar redesign, restaurar padrão antigo ou suprir lacuna por iniciativa do agente. Esta diretriz substitui também as recomendações históricas de usar os PNGs como “linguagem visual” na implementação. Regras, privacidade, autorização e contratos continuam com PRD/TDD/specs; divergência não resolvida exige esclarecimento.

O código de demonstração não é o runtime produtivo: substituir dados fictícios, seletor de cenários, feedback de intenção e gravação simulada por serviços e navegação reais, mas preservar as interações e a apresentação aprovadas. A logo permanece SVG local e os ícones produtivos usam Lucide, conforme adaptações já aprovadas.

Informação necessária ao HTML e ausente na API pode justificar query/projeção simples, campos aditivos ou endpoint de leitura mínimo conforme DT-33, após evidenciar a lacuna e documentar contrato e verificação antes do código. Não cria obrigação de nova API nem autoriza novas regras, entidades, schema, escrita ou funcionalidades. Nenhum HTML ou código da aplicação é alterado nesta reconciliação.

**Planejamento aprovado em 29/11/2026:** depois das verificações da autocontenção, a solicitante aprovou integralmente a SDD via `question`, incluindo este plano, sem autorizar Apply. Os registros de revisão/aprovação pendente abaixo são históricos. Permanecem 0/36 tarefas; implementação somente em sessão futura explicitamente autorizada.

## Autocontenção resolvida — 29/11/2026

Após esclarecimento e autorização via `question`, os 12 HTMLs incorporam os SVGs antes referenciados por arquivo: logo (2), 23 ícones em `icons/` e mostrar senha em `assets/`. Foram substituídas 150 ocorrências, incluindo referências em scripts demonstrativos, por data URI com os mesmos bytes. Os arquivos-fonte e a identidade visual foram preservados. Somente sete espaços ao fim de linha nos seis HTMLs novos foram removidos, conforme autorizado; não houve reformatação geral.

A conferência isolada sem outros arquivos ao lado dos HTMLs não produziu requisições adicionais de recursos. Em Chromium por HTTP local, 176 comparações de cenário/largura e 24 pares de capturas iniciais antes/depois não apresentaram divergência no recorte medido. São verificações de empacotamento de protótipos, não testes da aplicação; `file://`, outros navegadores, movimento normal e leitor de tela não foram exercitados nesta passagem. A exigência de arquivo único agora é atendida sem dispensar o schema. As limitações e o histórico de 28/11 abaixo permanecem para rastreabilidade.

## Atualização de prontidão — 28/11/2026

Todos os doze protótipos foram integralmente aprovados pela solicitante via `question`, incluindo as seis composições abaixo. Os registros de geração/revisão pendente nas seções seguintes são históricos; não recriar os arquivos. A correspondência de paridade integral está atualizada em `design.md` e `tasks.md`.

Esta preparação preservou os HTMLs sem edição. Eles incluem CSS/JS/fonte, mas ainda referenciam SVGs locais: logo (2) da documentação, ícones em `icons/` e `assets/mostrar-senha.svg` da autenticação. Portanto, a declaração histórica de arquivo único autocontido não corresponde integralmente aos arquivos atuais. A solicitante reafirmou logo SVG e ícones da biblioteca Lucide no produto, mas não autorizou incorporar recursos aos HTMLs. Essa decisão permanece pendente, sem modificar o schema ou presumir dispensa.

A inspeção técnica desta preparação percorreu os 61 cenários das seis composições em 1440/768/390/320 px (244 combinações), sem overflow da página, imagens quebradas ou erro JavaScript observado. Não é homologação da aplicação nem substitui a aprovação humana registrada separadamente. Permanecem 0/36 tarefas; SDD reconciliada e autorização de Apply são gates posteriores. Evidências completas e limitações em `docs/retomada-fase-6-refino-visual.md`.

Procedimento do Propose para cobrir cada superfície do refinamento visual com um HTML autocontido. Este arquivo não é tarefa de Apply.

Estado em 28/11/2026: os doze HTMLs já existem (onze de produto e o padrão `listagem-drawer.html`). O shell interativo aprovado de `visao-geral.html` foi propagado aos nove outros HTMLs autenticados por autorização expressa, preservando suas composições; login/registro não participam dessa passagem. A aprovação do shell não aprova integralmente as seis composições antes chamadas de previstas. O Apply não está autorizado; suas 36 tarefas permanecem desmarcadas.

Revisão vigente aprovada: propagar o shell atual de `visao-geral.html` aos nove outros HTMLs autenticados. Logo SVG (2) de 168 × 45 px, chevrons, blocos da marca 56/84/56 px, margem inicial de navegação 36/16/16 px e Header **75/56/71 px** expandido/recolhido/mobile, conforme F6-IN-02/09/10 e decisão 2. Substitui a barra uniforme de 56 px, bloco uniforme de 88 px e ícone de painel; preservar data antes da conta/divisória, avatar 28 px, username em uma linha e Administrador no dropdown/nome acessível. Contrato futuro em 1.1/1.3, 2.1/2.2/2.6, integrações 3.5/4.x/5.x e consolidação 6.4. Login/registro não participam. A aprovação transversal não altera revisão integral das composições, as 36 tarefas pendentes ou a necessidade de autorização explícita do Apply.

## 1. O que o projeto realmente tem

Há onze rotas. A única rota nova da fase continua sendo `/veiculos/:id`. As outras já existem, e várias abas compartilham a mesma página.

| Superfície real | Rota | Composição que o HTML precisa mostrar |
|---|---|---|
| Login e registro | `/entrar`, `/registrar` | Já prototipados |
| Visão geral | `/painel` | Já prototipada |
| Veículos e detalhe | `/veiculos`, `/veiculos/:id` | Já prototipados, com drawer de foto |
| Grupos | `/grupos-planos?aba=grupos` | Grade de cards, três modalidades em cada card e drawer só com o nome |
| Planos | `/grupos-planos?aba=planos` | Seletor de grupo, três cards e drawer com campos que mudam conforme a modalidade |
| Clientes | `/clientes?aba=clientes` | Tabela e drawer longo, com PF/PJ e endereço |
| Condutores | `/clientes?aba=condutores` | Tabela, seletor de cliente que a F6 torna visível e drawer próprio |
| Vínculos | aba da mesma página, sem item na sidebar | Duas colunas: formulário de associação e lista de pessoas vinculadas |
| Taxas e serviços | `/precos-servicos?aba=taxas` | Tabela paginada e drawer |
| Seguros | `/precos-servicos?aba=seguros` | Aviso, formulário na própria página e dois cards de preço |
| Combustíveis | `/precos-servicos?aba=combustiveis` | Dois cards com histórico de vigência e drawer de novo preço |
| Locações, Devoluções e Histórico | `/alugueis`, `?estado=EmAberto`, `?estado=Concluido` | A mesma lista, filtros, drawer de consulta e diálogo central de ocultação |
| Nova locação e edição | `/alugueis/nova`, `/alugueis/:id/editar` | Um formulário contínuo em seções, estimativa e caução separada |
| Devolução | `/alugueis/:id/devolucao` | Retorno, taxas preservadas, prévia, estado incerto e consulta final |

`listagem-drawer.html` não é uma tela. É o padrão de tabela, paginação, vazio e drawer. Ele não descreve cards de grupo, seguros, combustíveis, vínculos, o diálogo de ocultação, a contratação nem a devolução.

Ficam de fora, como o README de `docs/referencias-visuais/figma-vertice/` já fixa: detalhe de cliente, botão “Ver”, busca textual, filtro por tipo, ordenação por coluna, contratação em três passos e página nova para cada item da sidebar. Os PNG de contratação e de detalhe de cliente continuam só como linguagem visual.

A consulta de aluguel e a consulta final da devolução são drawers laterais. A ocultação é diálogo central. O protótipo preserva esse tipo de superfície.

## 2. Divisão original dos lotes — arquivos já gerados

Os seis arquivos abaixo já foram gerados, um por superfície de rota, com variações no seletor de cenário. A tabela registra sua organização, não uma ordem para recriá-los. Um arquivo por item da sidebar repetiria o shell e faria Devoluções, Histórico, Seguros e Combustíveis parecerem páginas que não existem.

| Lote | Arquivo novo | O que a revisão olha | Itens da sidebar |
|---|---|---|---|
| 1 | `grupos-planos.html` | Aba de grupos, aba de planos, drawer de grupo, drawer de plano, vazio e erro | Grupos e Planos |
| 2 | `clientes-condutores.html` | Três abas, drawer de cliente, drawer de condutor, filtro por cliente e vínculos | Clientes e Condutores |
| 3 | `precos-servicos.html` | Taxas com drawer, seguros na página e combustíveis com histórico | Taxas, Seguros e Combustíveis |
| 4 | `alugueis-lista.html` | Filtros, tabela, consulta lateral e diálogo de ocultação; cenários Todos, Em aberto e Concluído | Locações, Devoluções e Histórico |
| 5 | `contratacao.html` | Formulário único; cenários nova, edição e resposta incerta | Aberto pela visão geral e pela lista |
| 6 | `devolucao.html` | Formulário, prévia, resposta incerta e devolução concluída | Aberto a partir de Em aberto |

A ordem começa pelo cadastro cuja composição menos se parece com a tabela já aprovada. Grupos estabelece cards, abas e drawer. Pessoas estabelece o drawer longo. Preços reutiliza os dois. A lista de aluguéis vem antes dos dois formulários operacionais.

Estas superfícies compartilham composição de propósito:

- Devoluções e Histórico são a lista de aluguéis com outro estado inicial.
- Editar locação é a mesma página de contratação, com a faixa de preços preservados.
- Seguros e combustíveis são abas de `/precos-servicos`, com composição própria dentro do mesmo arquivo.
- Vínculos permanece aba, sem destino novo na sidebar.
- Vazio, carregamento e erro ficam no seletor de cenário, no padrão de login e registro.

Os seis HTML já existentes permanecem: `login.html`, `registro.html`, `visao-geral.html`, `veiculos-lista.html`, `veiculo-detalhe.html` e `listagem-drawer.html`. O último continua como contrato dos primitivos de tabela e drawer.

## 3. Consistência entre lotes

Cada HTML continua autocontido, com a Manrope variável já fixada no design, CSS inline e dados fictícios. Não há folha compartilhada: o arquivo precisa abrir em `file://`.

A consistência vem de copiar:

- O chrome autenticado sai de `visao-geral.html`: sidebar 280/80 px, drawer mobile, SVG local (2) de 168 × 45 px sem assinatura duplicada, chevrons de 20 px/1,75 px e ritmo aprovado da decisão 2. Blocos da marca 56/84/56 px, padding superior 20/20/16 px e margem inicial da navegação 36/16/16 px; grupos/sublinks/ícones alinhados como o doador. Header floresta fixo de **75 px expandido** (20 + 56 − 1, base 1 px acima do bloco superior), **56 px recolhido** (não cresce com o empilhamento) e **71 px mobile** (16 + 56 − 1), sem animar altura. Dia/data atuais de São Paulo → divisória 1 × 24 px → conta à direita, versão extensa acima de 1100 px/abreviada até essa largura e leitura acessível completa. Avatar 28 px, username/chevron desktop, mobile só avatar; Administrador no dropdown/nome acessível. Alvos 44 px, padding/gap de 24/16 px desktop e 12/8 px mobile, Abrir menu à esquerda somente no mobile. Sem frase/acento/calendário em caixa/controle desktop no Header. Breadcrumb/título/ícone/descrição/ações mantêm altura natural e decisão 6.5 no conteúdo. Banner/rodapé de revisão e feedback demonstrativo não entram no produto; nele distribuir a marca localmente em `app/` e implementar um shell compartilhado. Login/registro não recebem essa passagem.
- Tabela, paginação, vazio e drawer estreito saem de `listagem-drawer.html` e de `veiculos-lista.html`.
- Tokens, escala tipográfica e raios saem da decisão 1 do `design.md`.
- A seleção por `aria-current` acompanha as abas/cenários locais, incluindo Seguros/Combustíveis sob Configurações e os três contextos de aluguéis. Não mover Vínculos para a navegação nem converter diálogo em drawer. No produto, os mesmos destinos usam rotas/queries reais e o logout existente.

HTML já revisado só é reaberto em passagem própria autorizada. A propagação atual é essa passagem: nove destinatários e o doador `visao-geral.html`, sem novas telas/estados em arquivos separados, sem editar `app/`. CSS/JS do shell permanecem autocontidos em cada HTML; na aplicação o shell deve ser compartilhado, não duplicado por tela.

Cada arquivo declara doador e cobertura. O design distingue composição **revisada** de **gerada, revisão integral pendente**; aprovação do shell é um recorte próprio, não aprovação tácita de todas as composições. F6-IN-09 e tarefas 2.1–2.3/2.6 e 6.4 exigem implementar/verificar o shell no produto, independentemente do JavaScript dos HTMLs.

## 4. Histórico de geração dos lotes — não recriar arquivos

O comando é `/opsx-update fase-6-refino-visual`. A change já existe. O Update revisa artefato existente, pode acrescentar HTML no diretório `prototypes/` e não edita `app/`.

O formato abaixo documenta o procedimento original. Todos os arquivos citados já existem; revisões futuras devem pedir alteração delimitada do arquivo existente, não repetir sua criação:

```text
/opsx-update fase-6-refino-visual

Continue a change existente. Mesma intenção de produto: refinamento visual da F6.
Não crie outra change. Não execute /opsx-apply nem /apply-bloco.
Não edite app/. Não marque tasks. Não altere os HTML já revisados.
Siga openspec/changes/fase-6-refino-visual/plano-prototipos.md.

Nesta sessão, crie somente:
openspec/changes/fase-6-refino-visual/prototypes/<arquivo>.html

Comportamento: templates atuais dos componentes dessa superfície, specs da change e o recorte da F6.
Visual: copie o chrome de prototypes/visao-geral.html e os primitivos de
prototypes/listagem-drawer.html. Tokens da decisão 1 do design.md.
Manrope já fixada no design, CSS inline, sem CDN, dados fictícios, lang pt-BR.
Cenários no seletor de revisão: <lista do lote>.
Fora deste arquivo: as composições dos outros lotes e os itens excluídos pelo README das referências.
Ao terminar, pare e aguarde revisão. Não antecipe o próximo lote.
```

Depois da revisão, uma atualização curta muda o status daquele arquivo para revisado no `design.md` e na seção “Cobertura de protótipos” de `tasks.md`, e cita o arquivo na tarefa 5.x correspondente. O arquivo só entra na paridade do Apply nesse momento.

## 5. Como permanecer no Propose

O OpenSpec marca o artefato `prototype` como concluído quando existe qualquer HTML. Os seis arquivos já revisados bastam para esse status. Status completo não é aprovação da SDD.

O que segura a implementação é o pedido:

- usar só `/opsx-update`;
- escrever em cada sessão que Apply, `/apply-bloco` e edição de `app/` estão fora;
- não recriar os arquivos já gerados nem duplicar protótipos por estado do shell;
- não marcar nenhuma das 36 tarefas;
- submeter a SDD à aprovação integral só quando os onze HTML de produto e o padrão `listagem-drawer.html` estiverem revisados;
- iniciar o Apply somente depois de autorização explícita.

As decisões e a spec de navegação foram reconciliadas com o shell aprovado. As 36 tarefas e os seis blocos permanecem; F6-IN-09 está explicitamente vinculado às tarefas de implementação, integração, testes dirigidos e paridade. A conferência de protótipos é apenas evidência do Propose, não teste de aplicação, aceite F6 ou autorização de Apply.
