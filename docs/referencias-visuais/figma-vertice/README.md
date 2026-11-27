# Vértice — referências visuais

Vértice é o nome do produto na interface e esta pasta é a fonte visual da Fase 6. Os quadros descrevem pele, navegação e estados. A locadora continua sendo o negócio administrado pelo administrador.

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

O espaçamento do quadro é 4, 8, 12, 16, 24, 32 e 48. Os raios são 8, 12 e 16. O alvo interativo mínimo é 44 px. No desktop a partir de 1280 px, a sidebar tem 240 px e o conteúdo margem de 32 px. Abaixo de 768 px, o menu fica recolhido e o conteúdo vai para uma coluna. Tabela recolhe; indicadores podem ir para duas colunas.

A implementação continua em Tailwind CSS, Lucide e componentes próprios. Não entra biblioteca de UI nova. Foco visível, rótulo persistente e erro associado ao campo por texto, não só por cor. A pele preserva `id`, papel, nome acessível e ordem de tabulação dos controles já cobertos por teste.

## Marca e shell

A marca **Vértice**, com o apoio “Gestão de locadoras”, aparece na autenticação, na sidebar, no header, nos títulos e nos demais textos de marca. O shell atual, que se apresenta como “Locadora” e leva o hub “Sua empresa” para `/painel`, passa a usar este shell.

O chip do header fica no mesmo lugar e no mesmo desenho do quadro. O texto exibido é **Administrador**. O quadro escreve “ADMIN”; essa é a adaptação. `GET /api/v1/session` devolve conta e empresa. A v1 tem uma conta administrativa por empresa. Cliente e condutor não entram no sistema, então não há papel a consultar.

O rodapé da sidebar mostra o username informado no login, guardado em memória no mesmo ciclo de vida do token e descartado com a sessão. A memória atual guarda tokens, `contaId` e `empresaId`. Guardar o username não altera o contrato da sessão. O nome `marina.locadora` do quadro é demonstrativo. “Sair da conta” executa o logout que a aplicação já tem, inclusive quando a revogação remota não se confirma.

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
