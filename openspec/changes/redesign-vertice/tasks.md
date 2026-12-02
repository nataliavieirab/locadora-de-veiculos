# Tasks

## 1. Fundamentos, home e acesso

- [ ] 1.1 Aplicar em `app/frontend` os tokens claro/escuro, os WOFF2 preferencialmente locais com licença e fallback, a marca vetorial e o favicon final (DT-40, F6-IN-01/08). Conferir bytes/dimensões do favicon, fontes e ícones em `prototypes/home.html`, `prototypes/login.html` e `prototypes/visao-geral.html`; verificar que o bundle não pede fontes externas e que o fallback opaco mantém contraste.
- [ ] 1.2 Integrar o estado de tema da SPA e o alternador reutilizável só com ícone. Cobrir com teste dirigido atualização do nome, acionamento pelo teclado, Escape da dica, foco estável, preservação de um campo preenchido e retorno ao escuro após recarga; conferir alvos e paletas com `prototypes/home.html`, `prototypes/login.html`, `prototypes/registro.html` e `prototypes/visao-geral.html`.
- [ ] 1.3 Implementar `/` com a apresentação e prévia inerte de `prototypes/home.html` (RF-20, CA-13, DT-39). Testar abertura direta e recarga, CTA para login/painel, registro, guarda de rotas administrativas, navegação com sessão em memória e ausência de requisições privadas na home. Conferir âncoras, alternativa da prévia, teclado e reflow a 320 px nos dois temas.
- [ ] 1.4 Atualizar login e registro conforme `prototypes/login.html` e `prototypes/registro.html` mantendo Signal Forms, campos, nomes, ordem, associações, erros, aviso de criação e sessão reais (RF-01/02, CA-01, F6-IN-04/05). Rodar os specs de acesso afetados e conferir teclado, foco de erro, Mostrar/Ocultar senha e ausência de simulação ou autenticação direta após registro.

## 2. Shell e visão geral

- [ ] 2.1 Aplicar ao shell existente o header, breadcrumb único e navegação de `prototypes/visao-geral.html` (DT-40 e F6-IN-02/03/09). Verificar links e queries, ativação por aba, contexto de detalhe/edição, data real de São Paulo, username longo e menu de conta; executar os specs afetados do shell, incluindo redirecionamento e guard de logout durante operação bloqueada.
- [ ] 2.2 Atualizar a composição responsiva, foco e estados do shell conforme `prototypes/visao-geral.html`. Verificar larguras 280/80 px e `min(280px, 90vw)`, transições 767/768 e 1279/1280, tela baixa, foco no acionador visível, Escape na camada mais interna, contenção, ausência de inércia residual e coexistência com menus/drawers de negócio, nos dois temas e com movimento reduzido.
- [ ] 2.3 Atualizar a apresentação de `/painel` conforme `prototypes/visao-geral.html` e `interface/visao-geral`. Rodar specs de painel para retornos de hoje/atrasados, instante limite, paginação, falha parcial e nova tentativa, frota zero/vazio e estimativa sem caução. Conferir tabela com rolagem local e destino das três ações no painel produtivo.

## 3. Superfícies administrativas

- [ ] 3.1 Atualizar lista, filtros e edição de frota e consulta somente leitura do veículo conforme `prototypes/veiculos-lista.html` e `prototypes/veiculo-detalhe.html` (RF-06/07, CA-03, F6-IN-07). Rodar specs de veículos, detalhe e foto; conferir rota `/veiculos/:id`, estados com/sem foto e falha, drawer existente, bloqueios e ausência de acesso público à imagem.
- [ ] 3.2 Atualizar Pessoas e Grupos/Planos conforme `prototypes/clientes-condutores.html` e `prototypes/grupos-planos.html` (RF-04/05/08/09, CA-02/04). Rodar specs afetados; conferir teclas de abas e query suportada, título e breadcrumb, filtro de condutores, vínculos PF–PJ e diálogo `#editor` de Planos, sem confundir zero com ausência.
- [ ] 3.3 Propagar tokens/primitivos para Preços e Locações conforme `prototypes/precos-servicos.html` e `prototypes/alugueis-lista.html`, preservando composições e ações (RF-11–13/16/19, CA-05/07/10). Rodar specs das listagens; conferir formulário de Seguros, histórico de Combustíveis, ações de Taxas em tabela local e filtros, consulta e ocultação existentes.
- [ ] 3.4 Aplicar a aparência comum à contratação, edição e devolução conforme `prototypes/contratacao.html` e `prototypes/devolucao.html` (RF-14–18, CA-06–09/12). Rodar specs afetados de contratação e devolução; conferir formulários contínuos, prévia/confirmar, reautenticação/resultado incerto, gates e caução separada. Verificar formulário e prévia lado a lado a partir de 1024 px e empilhados abaixo dessa largura.

## 4. Verificação integrada local

- [ ] 4.1 Registrar a paridade dos HTMLs e da aplicação com os deltas nos dois sentidos: cenários e interações previstos aparecem onde aplicáveis; nenhum controle demonstrativo, dado fictício ou funcionalidade sem requisito entra no produto. Cobrir J-01–05, DT-39–41 e CA-11/13, com contraste, teclado, zoom nativo de 200%, reflow a 320 px CSS, fallback opaco e movimento reduzido. Executar `scripts/verificar.sh --front --front-build` no bloco final, OpenSpec estrito e checagem de segredos. Exercitar no build a raiz, deep links e fallback estático. Registrar comandos, resultados e limitações separadamente de evidências dos HTMLs.
