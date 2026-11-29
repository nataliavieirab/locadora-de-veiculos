# Vértice — referências visuais

Vértice é o nome do produto na interface. Esta pasta registra a **origem histórica** do desenho da Fase 6, não a fonte definitiva de apresentação no Apply. A locadora continua sendo o negócio administrado pelo administrador.

**Precedência confirmada via `question` em 29/11/2026 — DT-33:** seguir os 12 HTMLs aprovados de `openspec/changes/fase-6-refino-visual/prototypes/` para layout, composição, espaçamentos, tipografia, cores, responsividade, estados e interações visuais, com as adaptações produtivas já aprovadas. Este README, PNGs e Figma não prevalecem sobre esses HTMLs nem autorizam completar lacunas por iniciativa do agente. Descrições anteriores abaixo são o histórico da origem; não devem restaurar padrões superados. PRD/TDD/specs preservam regras, segurança e contratos; divergência não resolvida exige esclarecimento.

**Leituras de suporte:** DT-33 substitui a exclusão absoluta anterior de ajustes na API. Reusar o existente primeiro; somente informação necessária ao HTML aprovado e realmente ausente pode justificar query/projeção simples, campo aditivo ou endpoint mínimo de leitura, com contrato documentado e testes pertinentes. Não cria obrigatoriedade de resumo/listagem/enriquecimento, funcionalidade nova ou autorização para mudar regras, escrita, schema, privacidade ou histórico.

Namespaces `Locadora.*`, rotas já existentes, contratos, identificadores `RF`/`DT`, nome da solution e pastas `app/` permanecem. A rota nova da fase é somente o detalhe somente leitura `/veiculos/:id`.

Estes PNG são exportações do Figma. Não são os protótipos HTML exigidos pelo schema `prototype-first`. A change `fase-6-refino-visual` não é criada por esta preparação.

## Sistema visual

A fonte está em [`sistema/sistema-visual.png`](sistema/sistema-visual.png).

| Token | Uso no quadro |
| --- | --- |
| Floresta `#173C35` | Sidebar, títulos e ação primária |
| Lima `#D6EA88` | Destaque e item ativo |
| Papel `#F6F7F2` | Fundo |
| Cinza `#66736D` | Texto de apoio |
| Erro `#A7352D` | Erro de campo e alerta |

Manrope é a fonte da interface: títulos em semibold, corpo, rótulos e dados nos tamanhos do quadro. A fase a auto-hospeda na aplicação, sem CDN. Os arquivos da fonte não estão nesta pasta.

O espaçamento do quadro é 4, 8, 12, 16, 24, 32 e 48. Os raios são 8, 12 e 16. O alvo interativo mínimo é 44 px. O shell refinado aprovado na F6 tem sidebar expandida de 280 px e trilho de 80 px, com controle dentro da Sidebar no desktop: padrão expandido a partir de 1280 px e recolhido entre 768–1279 px, com escolha manual em memória. A ampliação aprovada de 240 para 280 px acrescenta 40 px de respiro entre marca e controle, sem alterar trilho, breakpoints ou mobile. Conteúdo com margem de 32 px no desktop amplo. Abaixo de 768 px, usar drawer modal sobreposto de até 320 px, preservando ao menos 40 px de backdrop, e conteúdo em uma coluna. Tabelas mantêm rolagem própria e semântica.

A implementação continua em Tailwind CSS, Lucide e componentes próprios. Não entra biblioteca de UI nova. Foco visível, rótulo persistente e erro associado ao campo por texto, não só por cor. A pele preserva `id`, papel, nome acessível e ordem de tabulação dos controles já cobertos por teste.

## Marca e shell

A marca **Vértice**, com o apoio “Gestão de locadoras”, aparece na autenticação, na sidebar, no header, nos títulos e nos demais textos de marca. O shell atual, que se apresenta como “Locadora” e leva o hub “Sua empresa” para `/painel`, passa a usar este shell.

**Adaptação aprovada do shell em 28/11/2026:** `visao-geral.html` da change `fase-6-refino-visual` é a referência do shell interativo, propagado aos demais HTMLs autenticados. O Header permanece floresta, fixo, com **75 px na sidebar expandida, 56 px recolhida e 71 px no mobile**, sem animar altura, com data antes da conta e divisória à direita. Substituir o chip isolado do quadro por avatar de iniciais e username em uma linha, com dropdown branco contendo identificação e somente **Sair da conta**; **Administrador** fica no dropdown e no nome acessível, não em segunda linha no acionador. No mobile, apenas avatar no acionador; identificação completa no dropdown. `GET /api/v1/session` continua devolvendo conta e empresa; não criar papel, perfil, foto ou endpoint.

O username sai do rodapé da sidebar e passa à conta do Header, guardado em memória no mesmo ciclo de vida das credenciais e descartado com a sessão. Guardá-lo e derivar iniciais não altera o contrato remoto. `marina.locadora`, “ML”, “Conta demonstrativa”, rodapé de revisão e feedbacks dos HTMLs não entram no produto. “Sair da conta” executa o logout existente, inclusive quando a revogação remota não se confirma. Sem storage, upload ou fotografia externa.

Drawer mobile contém/restaura foco, torna o fundo inerte e bloqueia sua rolagem; fecha por botão, backdrop, Escape ou seleção de destino. Trilho mantém tooltips por hover/foco e nomes acessíveis. Configurações expande Seguros/Combustíveis abaixo do item ou em painel lateral no trilho. Dropdown, navegação e diálogos de negócio não devem disputar foco; mudanças de viewport limpam bloqueios e transições respeitam movimento reduzido. Esses comportamentos são obrigatórios no Apply pela spec F6-IN-09, design e tarefas da change, não apenas animações demonstrativas dos protótipos. Os PNG registram a origem histórica da linguagem visual; a apresentação vigente deve seguir os HTMLs aprovados, conforme DT-33.

A data impressa nos quadros, 14 de novembro de 2026, é cenário do Figma. Se o header mostrar uma data, ela é a data corrente em `America/Sao_Paulo`.

Nomes, documentos, placas, valores e empresas desenhados nos quadros são dados demonstrativos. A aplicação usa os dados reais da empresa e não copia esses exemplos para fixture ou catálogo.

## Sidebar

Cada item abre página ou aba que já existe. Nenhum item cria página nova de módulo. A aba de vínculos continua em `/clientes`, sem item próprio.

| Item | Destino |
| --- | --- |
| Visão geral | `/painel`, dentro do shell, no lugar do hub “Sua empresa” |
| Locações | `/alugueis`, com os filtros que a lista já tem |
| Devoluções | A mesma lista, estado `EmAberto`. A devolução continua em `/alugueis/:id/devolucao` |
| Histórico | A mesma lista, estado `Concluido`. Ocultação e incluir ocultos continuam nessa tela |
| Veículos | `/veiculos`. O detalhe entra em `/veiculos/:id` |
| Grupos | `/grupos-planos`, aba `grupos` |
| Planos | `/grupos-planos`, aba `planos` |
| Clientes | `/clientes`, aba `clientes` |
| Condutores | `/clientes`, aba `condutores` |
| Taxas e serviços | `/precos-servicos`, aba `taxas` |
| Seguros | `/precos-servicos`, aba `seguros`, sob Configurações |
| Combustíveis | `/precos-servicos`, aba `combustiveis`, sob Configurações |

A aba ativa e o estado inicial da lista de aluguéis passam pela query da rota. Os valores são os que as telas já aplicam: `grupos`, `planos`, `clientes`, `condutores`, `taxas`, `seguros`, `combustiveis`, `EmAberto` e `Concluido`. O nome do parâmetro fica para a SDD da change. Essa query não cria consulta de API.

## Autenticação e visão geral

Estes quadros pedem fidelidade alta de layout. Mensagens, erros e números são os reais.

A autenticação mantém usuário, e-mail e senha do registro, e usuário e senha do login. O quadro de credencial inválida mostra uma frase de exemplo. O texto exibido continua sendo a mensagem que a aplicação já usa para credencial, limite e erro de campo. O quadro define o tratamento visual: resumo, campo associado e foco.

A visão geral, em [`sistema/visao-geral.png`](sistema/visao-geral.png), calcula só com dado real:

- Frota: total de veículos.
- Disponíveis: `somenteDisponiveis`, veículo sem aluguel em aberto.
- Alugados: aluguéis com `estado=EmAberto`.
- Barras por grupo: os mesmos totais, por grupo real. Os nomes e as frações do quadro são demonstrativos.
- Previstos para hoje: aluguéis em aberto cujo `retornoPrevistoUtc`, em `America/Sao_Paulo`, cai no dia civil corrente.
- Em atraso: aluguéis em aberto cujo `retornoPrevistoUtc` já passou nesse fuso. A contagem é independente da anterior. O flag `AtrasoPendente` da estimativa continua significando multa ainda não apurada e não alimenta esse número.
- As duas contagens percorrem as páginas existentes da lista. Não há endpoint único de resumo. Falha ao percorrer as páginas aparece como erro, não como total completo.
- A tabela usa os campos que a lista de aluguéis já devolve: placa, condutor, modalidade, retorno previsto e `totalConhecido`.
- Zero, vazio, erro e carregamento ficam visíveis.

“Nova locação” abre `/alugueis/nova`. “Ver todas as locações” abre `/alugueis`. “Registrar devolução” e “Ver devoluções” abrem a lista em `EmAberto`. Uma ação de consulta na linha, se permanecer, abre a consulta que a lista já tem.

## Detalhe de veículo

Não há quadro de detalhe de veículo nesta pasta. A página `/veiculos/:id` é somente leitura, no mesmo sistema visual, com os campos que o cadastro já tem e com a foto quando ela existe. Veículo sem foto continua válido e mostra estado vazio. Criar, editar e o envio opcional da foto permanecem no drawer atual.

## Demais telas

Grupos, planos, clientes, condutores, vínculos, taxas, seguros, combustíveis, aluguéis, contratação e devolução mudam de pele e passam a usar o shell. Fluxos, campos e regras permanecem. Os editores que hoje são diálogos continuam diálogos. O quadro de cliente em página inteira informa campos, erros e estados; não cria rota nova de cadastro.

## Filtros que a API já tem

- Aluguéis: estado, veículo, intervalo de saída e incluir ocultos. Devoluções e Histórico só escolhem o estado inicial.
- Veículos: filtro por grupo e agrupar por grupo, que a tela já tem. Entra também “somente disponíveis”, o parâmetro `somenteDisponiveis`. `aluguelEmEdicaoId` fica só no fluxo de edição de contrato.
- Condutores: seletor de cliente com o `clienteId` que `GET /condutores` já aceita e que o serviço do frontend já envia. A aba geral hoje não mostra esse controle.

Clientes, grupos, taxas, seguros e combustíveis continuam só com paginação. A aba de planos mostra os planos que a tela de grupos já carrega.

## Fora da Fase 6

Estes itens aparecem em alguns quadros e ficam de fora. Não entram no checklist da Fase 6 e não condicionam a Fase 7.

- Busca textual, filtro por tipo de cliente e ordenação por coluna.
- Página de detalhe de cliente, inclusive o quadro [`sistema/clientes-detalhes.png`](sistema/clientes-detalhes.png) e o botão “Ver” da listagem.
- Contratação em três passos e reorganização da devolução. Os quadros `nova-contratacao-*.png` informam seleção, estimativa, caução separada, erro e confirmação. O fluxo continua em `/alugueis/nova`, `/alugueis/:id/editar` e `/alugueis/:id/devolucao`.
- Endpoint único de resumo.
- Enriquecer a lista de aluguéis com nome do cliente, modelo e grupo.
- `GET /planos?grupoId` como listagem filtrada.

Os estados de vazio, erro de carga e exclusão protegida desenhados na listagem de clientes continuam no escopo visual, porque a aplicação já os possui.

## Catálogo

| Arquivo | Uso na Fase 6 |
| --- | --- |
| `autenticacao/login.png` | Login, fidelidade alta, mensagens reais |
| `autenticacao/login-credenciais-invalidas.png` | Tratamento visual do erro de credencial |
| `autenticacao/cadastro.png` | Registro da empresa e da conta |
| `autenticacao/cadastro-validacao.png` | Erros de campo do registro |
| `sistema/sistema-visual.png` | Tokens, Manrope, campos, botões e estados |
| `sistema/visao-geral.png` | Visão geral, fidelidade alta, números reais |
| `sistema/clientes-listagem.png` | Pele da listagem; busca, tipo e “Ver” ficam de fora |
| `sistema/clientes-cadastro-edicao.png` | Campos e erros do editor atual, sem página nova |
| `sistema/clientes-detalhes.png` | Referência apenas; página de detalhe fora da fase |
| `sistema/nova-contratacao-selecao.png` | Linguagem visual da seleção; fluxo em três passos fora da fase |
| `sistema/nova-contratacao-dados.png` | Linguagem visual dos dados e da estimativa |
| `sistema/nova-contratacao-resumo.png` | Linguagem visual da confirmação e da caução separada |
