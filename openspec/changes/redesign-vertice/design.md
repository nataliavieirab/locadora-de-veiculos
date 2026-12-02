# Design

## Context

O Angular 22.3.0 hoje redireciona `path: ''` para `/painel`. `authGuard` consulta `MemoriaSessao` antes de abrir uma rota administrativa; serviços, interceptor e API confirmam acesso, renovação, revogação e isolamento. O shell cadastral concentra navegação, conta e sobreposições; os breadcrumbs ainda são apresentados no conteúdo de cada página. A F6 usa Manrope e uma única paleta floresta (DT-32/33); a revisão DT-39–41 delimita sua atualização.

A referência visual é o ZIP final `vertice-figma-make-prototype.zip`, SHA-256 `0c612389dea64fd4de52ac7c16a5aa0a465711efd15a06822e49977c9eda1d30`. A transposição usa `src/App.tsx`, `src/Admin.tsx` e `src/index.css` para os quadros, `public/favicon.png` para o ativo e `DESIGN.md` para a direção editorial. Quando o texto de `DESIGN.md` diverge da tela final (incluindo headline da home e medida de drawer), seguem a tela final e as adaptações aprovadas na etapa 1.

## Goals / Non-Goals

**Goals:** concentrar a pintura do redesign em tokens, primitivos e shell compartilhados; entregar a raiz como página pública estática dentro da SPA e verificar regressões nas jornadas existentes, com requisitos observáveis nos dois temas.

**Non-Goals:** portar o runtime React, reestruturar as rotas administrativas ou seus componentes de negócio, mudar API/DTOs/banco, criar mecanismo paralelo de autenticação, substituir controles nativos ou aplicar a exceção de leitura da antiga F6.

## Decisions

### DT-39 — Publicar a apresentação na raiz da SPA

- Substituir a entrada de redirecionamento em `app.routes.ts` por `loadComponent` de uma página pública. Usar links do Angular para login, registro e painel; os pontos de acesso da home derivam o destino do sinal de sessão existente ao renderizar/acionar. O indicativo de sessão local não comprova validade no servidor: `/painel` conserva `authGuard`, interceptor, renovação/reauth e autorização no backend. A home não dispara consulta de sessão ou leitura da empresa. A ilustração pode representar números coerentes, sem acessar serviços ou expor registros.
- Manter `CanDeactivate` de contratação/devolução em todas as navegações que partem desses fluxos, inclusive a proteção de logout do shell. Visitar `/` na aba não apaga uma sessão ativa; recarga ou outra aba não a restaura. Login bem-sucedido continua indo ao painel, registro ao login e logout ao destino vigente, incluindo aviso de revogação remota.
- Alternativas descartadas: enviar sessões ativas diretamente ao painel (impede a visita à home) ou manter a apresentação em outra SPA/host (introduz fronteira e deploy desnecessários, além de desalinhar a raiz aprovada). A referência de API é a [documentação oficial do Router](https://angular.dev/guide/routing/loading-strategies) e os padrões `loadComponent` já presentes no projeto.

### DT-40 — Tokens e ativos do redesign, comportamento do Angular

- Centralizar tokens para fundo, superfície, texto, apoio, borda, foco, acento e estados. Aplicar grafite/marfim e enxofre `#D5D582` no escuro; papel calcário e acento `#66651F` no claro, com sidebar oliva local ao shell. Vidro é seletivo, com superfície opaca como base; texto nunca depende da transparência. Preservar Tailwind 4.3.5 e Lucide Angular 1.77.0 nativos. O claro precisa de relações próprias entre cores; inversão do escuro e biblioteca nova foram descartadas.
- Distribuir DM Sans (UI) e Instrument Serif (destaques editoriais de home/acesso) preferencialmente como WOFF2 locais, com licenças e fallback. Adaptar o V/pista vetorial e wordmark da função `Mark`/`Brand` do ZIP a recurso/acabamento local acessível. Preservar bytes do `favicon.png` (96 × 96, SHA-256 `e83dfb12d209c2da1390e424398f81e745992339073f7e6ef38ae8b5aea1b522`) sob `app/frontend`, sem apontar para ZIP ou docs em runtime. A exigência F6 dos antigos SVGs e suas cores fixas cede no redesign; ícones de ação e seus nomes permanecem.
- Separar em um estado de UI da SPA a preferência de tema (escuro inicial, sem persistência), em vez de acoplá-la à memória das credenciais. Um controle reutilizável só com ícone usa o nome da próxima ação e preserva o mesmo nó focado; atualiza `data-theme`/`color-scheme` sem remontar entradas, menus, drawers ou abas. Limpar credenciais não exige apagar a preferência de tema da SPA.
- Reusar `shell-cadastral.component` e sua lógica, atualizando apenas o contrato de apresentação. As telas fornecem o breadcrumb contextual ao shell por uma entrada coerente com sua rota/aba e estado atual (sem serviço de dados nem DOM duplicado). Header de 80 px nominais; área do destino, data local de São Paulo, tema e conta podem redistribuir-se quando a largura útil exigir. Drawer `min(280px, 90vw)` abaixo de 768 px; trilho de 80 px ou sidebar de 280 px a partir de 768 px, com padrão expandido a partir de 1280 px. Acionador desktop fica no header e conserva comportamento e continuidade de foco. Usar o breakpoint para fechar sobreposição incompatível, não para reinicializar estado da tela. A alternativa de clonar o shell por módulo diverge em foco, navegação e sessão.
- Manter composições e contratos não cobertos no ZIP, incluindo ordem/links de sidebar e consultas com query; datas e paginação reais; `/veiculos/:id` em leitura e drawers de criação/edição com foto existente; editor de plano no `dialog`; abas completas de Pessoas e Preços; filtros, gates e formulários contínuos de Locação e Devolução. `painel-dados.ts` preserva a comparação por instante, a contagem independente no dia civil de São Paulo e o tratamento de falha parcial; não implementar a comparação por data do React. Estimativa segue com caução separada e sem valor fictício no produto.

### DT-41 — Composição acessível e verificável

- Preservar a coordenação de conta, Configurações, drawer e diálogos. Delegar a interação às superfícies já existentes: abertura por teclado, Escape da camada mais interna, contenção/restituição quando modal, desbloqueio do fundo e continuidade ao cruzar 768 px. Usar transições CSS progressivas, sem temporizador como fonte de estado e com `prefers-reduced-motion`. Conteúdo e foco ficam disponíveis imediatamente. O movimento estrutural permanece em até 220 ms.
- Critérios de revisão: contraste textual ≥4,5:1 (≥3:1 para texto grande) e ≥3:1 para limites/indicadores essenciais; foco visível e não encoberto; alvos de 44 × 44 px, operação principal sem mouse e erro/seleção identificáveis sem cor. Inspecionar claro, escuro e fallback opaco nos estados reais de foco, erro, seleção e indisponibilidade. Conferir 320 e 390 px, fronteiras 767/768 e 1279/1280, uma viewport baixa e zoom nativo de 200%; tabelas/abas grandes podem rolar localmente em região nomeada, sem rolagem horizontal da página. Um teste automatizado de layout é útil para regressão; não substitui inspeção de contraste, foco, zoom ou tecnologia assistiva.

## Prototype

- `prototypes/home.html`: home institucional e prévia pública inerte. Controles da área de revisão apenas alternam o destino entre os HTMLs do painel e acesso; não há sessão nem persistência nos arquivos.
- `prototypes/login.html` e `prototypes/registro.html`: acesso e registro na nova direção editorial, incluindo exemplos para estados reais e alternador só com ícone.
- `prototypes/visao-geral.html`: referência de shell, menu, temas e painel. `prototypes/veiculos-lista.html`, `prototypes/veiculo-detalhe.html`, `prototypes/clientes-condutores.html` e `prototypes/grupos-planos.html` preservam as superfícies do Angular sob a nova linguagem.
- `prototypes/precos-servicos.html`, `prototypes/alugueis-lista.html`, `prototypes/contratacao.html` e `prototypes/devolucao.html`: referências de propagação do sistema visual às composições existentes que o ZIP não cobre. Vínculos PF–PJ, Condutores e Grupos continuam representados nos quadros de seus módulos.
- Os HTMLs são autocontidos e usam CSS inline nativo com tokens da referência, DM Sans WOFF2 `v17`, Instrument Serif WOFF2 `v5` onde editorial, sob SIL OFL, e ícones incorporados. Os quadros existentes reaproveitam marcação e interações de revisão dos HTMLs F6; suas cores, marcas, tipografia e shell anteriores não são fonte normativa do redesign. CSS/JS inline e fixtures viabilizam revisão local, enquanto a aplicação usa Angular, seus próprios componentes, Tailwind/Lucide nativos e serviços reais. Identificadores e dados desses exemplos não entram no produto; links de revisão representam destinos Angular. Não há lacunas de apresentação marcadas nos protótipos.

## Risks / Trade-offs

- [Deriva do ZIP ou reprodução de simplificação React] → Conferir paridade nos dois sentidos com os deltas; registrar divergências intencionais (CTA, consulta de veículo, editor de plano, data, breadcrumb, atraso e fluxos fora do ZIP).
- [Header comprido em largura estreita ou nome longo] → Permitir quebra ou abreviação visual, preservar leitura completa e conferir foco após redimensionar, aplicar zoom ou expandir manualmente a sidebar.
- [Contraste baixo sobre vidro, desenho ou em estado de foco] → Medir sobre o fundo composto e usar superfície opaca ou ajustar token semântico quando necessário, inclusive no fallback.
- [Aparência do mock transmite dados ou opções reais] → Manter desenho sem controles, texto alternativo e indicação ilustrativa; conferir que a rota pública não inicia requisição de domínio.

## Migration Plan

Sem migração de dados. Validar build estático, rota raiz, deep links e fallback existente de `app/frontend/public/staticwebapp.config.json` sem reescrever API ou servir HTML no lugar de ativo ausente. Atualização pública depende de revisão, integração e dispatch autorizados pelo fluxo DT-37. Para reversão, republicar o artefato frontend do SHA anterior conhecido, com a mesma origem e configuração; registrar verificação de `/entrar` e deep links após a reversão. Nenhum passo remoto é parte deste Propose.
