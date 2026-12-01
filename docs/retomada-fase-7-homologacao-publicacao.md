# Retomada — `fase-7-homologacao-publicacao`

## Entrega por PR e republicação — autorização posterior em 01/12/2026

- Solicitante autorizou explicitamente commit, push, PR, integração por PR,
  abertura do gate, dispatch backend/frontend na main e fechamento do gate.
  Autorizou depois excluir branches `fix/*` locais/remotas somente se já
  incorporadas à main. Preservar feature/chore e todo trabalho não incorporado.
- Branch de entrega renomeada de `docs/evidencias-swa-f7` para
  `chore/encerramento-fase-7`, sem mudar arquivos ou base. Autorizações
  negativas e estados “sem commit” abaixo descrevem etapas anteriores.
- Código preexistente revisto: filtro opcional de ensaio antes do limite SQL,
  reconferência ordinal e proteções do transporte/manifesto; log real
  `.tmp/verificacao/20261130-223521-111118/backend-integracao.log`
  confirma **20/20**, zero falhas/ignorados. Sem alteração desde essas provas,
  sem repetir integração apenas para preparar a entrega.
- Atenção operacional: a allowlist existe apenas no harness. O startup da
  composição normal pode processar trabalhos antigos elegíveis do destino.
  Não interpretar este patch como bloqueio de expurgo na aplicação publicada.
  Preservação dos cinco objetos antigos continua restrição; resolver a
  compatibilidade dessa restrição antes de abrir o gate para republicação.
- Resultados posteriores de PR, merge, runs, fechamento do gate e exclusões
  devem ser registrados no próprio PR com IDs/SHAs/estado real; a autorização
  aqui não é evidência de execução ou de sucesso dessas operações.

## Encerramento documental reduzido — 01/12/2026

- **Change / fase:** `fase-7-homologacao-publicacao` / entrega F7 para TCC,
  schema `prototype-first`; não homologação integral de F7/v1.
- **Branch/worktree:** `docs/evidencias-swa-f7`,
  `.tmp/worktrees/evidencias-swa-f7/`, HEAD
  `9b66751e2bd759eab3ab22143721fcb5b0540420`. Checkout inicial
  `feat/fase-7-publicacao` estava desatualizado e foi preservado.
- **Modelo:** `openai/gpt-6.1-sol`; variante não exposta, sem troca.
- **Decisão:** após recusar o lote de novos ensaios, a solicitante aprovou
  via `question` **“Aprovar escopo e aceite TCC”** e
  **“Sincronizar e arquivar”**, com artefatos e dispensas especificados.
  Substitui o aceite adiado apenas para o encerramento acadêmico.
- **Escopo:** 31/36 tarefas originais comprovadas; 6.1/6.2/6.4 originais
  retiradas, preservadas sem checkbox/aprovação. 6.5/6.6 revisadas para
  consolidação fiel e aceite documental reduzido; checklist passa a 33.
  6.3 e todas as evidências anteriores permanecem.
- **Dispensado:** provas restantes de cadastro/data por teclado,
  auditoria publicada, campos/rótulos e exemplos exatos da listagem publicada,
  negativos/limites de fotos publicados e recuperação/retenção/expurgo reais R2.
  Não executados não se tornam aprovados nem provas locais se tornam remotas.
- **Documentos:** proposta, design, F7-PU-06/08, tarefas, PRD, TDD (DT-39)
  e consolidação final de `app/docs/validacao-fase-7-bloco-6.md`.
  Cruzamento CA-02/CA-04 corrigido na matriz final, sem alterar evidências.
- **Verificações anteriores ao Sync:** OpenSpec strict e `git diff --check`
  aprovados; scanner oficial pelo `verificador` aprovado,
  `.tmp/verificacao/20261201-123050-20758`. Hash do diff backend
  `fc527e793ded2209fc7dea2abcb6c6002929cab8e08a883ca212c0e94f6a7fb1`
  idêntico antes/depois: patch local preexistente preservado, não publicado.
- **Ambiente:** preflight feito no checkout inicial detectou SQL parado/porta
  fechada. Lote de execução foi recusado; não houve `--subir`, Apply de código,
  novos builds/testes de aplicação ou tentativa de reparar ambiente.
  A revisão e validação documental não dependem de SQL ativo.
- **Operações anteriores à mudança de estratégia:** somente consultas GitHub
  em leitura e abertura da tela pública de login; sem mutação. Após a decisão,
  nenhuma operação remota, upload, teste publicado ou acesso a banco/Azure/R2.
- **Limites:** preservar dados e cinco objetos antigos; manter regras do PRD,
  retenção de 30 dias, privacidade/histórico, riscos do codec e gates de uso real.
  Aceite TCC não autoriza operação real nem comprova F7-05 integral.
- **Conclusão real:** checklist revisado **33/33**, confirmado por OpenSpec
  `list --json`; `scripts/progresso-apply.sh ... --bloco 6 --conferir`
  aprovado, sem alteração de tarefas externas ao bloco. É fechamento do
  escopo reduzido, não execução de 36 ensaios.
- **Sync concluído:** `operacao/publicacao` criada com dez requisitos;
  `frota/fotos-privadas` atualizada somente em F5-FT-02/08. Comparação dos
  doze blocos com os deltas confirmou igualdade, título/Purpose preservados
  e demais requisitos inalterados. A primeira versão do comparador auxiliar
  falhou por regex gulosa; corrigida para cabeçalho de uma linha, passou.
  Nenhum conteúdo de spec precisou ser corrigido por essa falha do comparador.
  `openspec validate --specs --strict`: **15/15**, zero falhas.
  Validação estrita da change antes do arquivo aprovada.
- **Archive concluído localmente:** pasta
  `openspec/changes/archive/2026-12-01-fase-7-homologacao-publicacao/`,
  com `.openspec.yaml`, deltas, tarefas e demais artefatos preservados.
  Specs principais sincronizadas em `openspec/specs/operacao/publicacao/`
  e `openspec/specs/frota/fotos-privadas/`.
- **Estado Git:** sem commit, push, PR ou merge; alterações documentais e
  patch preexistente continuam locais. A change está encerrada/arquivada
  neste worktree, não integrada à main por esta sessão.
  Não retomar os ensaios dispensados por consequência deste encerramento.

## Bloco 6 — 01/12/2026 (UTC) — devolução concluída; fotos verificadas localmente

- **Change / fase:** `fase-7-homologacao-publicacao` / F7,
  schema `prototype-first`. Worktree `.tmp/worktrees/evidencias-swa-f7/`,
  branch `docs/evidencias-swa-f7`, base `9b66751e2bd759eab3ab22143721fcb5b0540420`.
  Modelo `openai/gpt-6.2-sol`, variante não exposta.
- **Progresso:** **30/36 → 31/36**; somente **6.3** marcada.
  5.5 e 5.6 preservadas. 6.1, 6.2, 6.4, 6.5 e 6.6 abertas.
- **Decisões via `question`:** correção F7-PU-06 e testes locais com catálogo
  descartável aprovados. Ensaio R2 real adiado pela decisão de manter só
  local. Dois lotes publicados autorizados separadamente: o segundo foi
  substituto do primeiro, sem fotos e com tratamento só dos IDs criados.
- **Local — 6.4:** `RetomadaFotos` aplica a lista exata do
  protetor/manifesto antes do limite de dez; guarda ordinal antes da
  posse e guardas de storage preservadas. Os testes mostraram que 11
  trabalhos externos, incluindo cinco antigos sintéticos, não mudaram
  estado/posse e não geraram chamadas. A lista vazia não processou
  nenhum; a única chave autorizada avançou. A composição padrão continua
  sem o filtro de ensaio.
- **Publicado:** `main`, runs de backend/frontend e bundle
  `main-ZE5VKTL7.js` conferidos no SHA acima; gate
  `F7_PUBLICACAO_LIBERADA=false` antes e depois. O lote `bada36294e`
  ficou sem resultado de registro, sem reenvio; conta/empresa pode existir.
  O lote `f1ac53c253` comprovou agrupamento por teclado, contratação
  `201` com offset `-03:00` e os três negativos de devolução `400`
  com combustível vigente, ETag preservado e conclusão `200`.
  A verificação da listagem parou por asserção incorreta no executor
  sobre o tamanho do resumo do CPF; não demonstra falha da aplicação.
- **Resíduos:** no lote substituto, uma sessão revogada e recusada,
  um contrato ocultado e cinco cadastros inativados. Conta/empresa,
  preço, plano contratado, grupo vinculado, trilhas e histórico
  permanecem. IDs e logs sanitizados no
  [documento de evidências](../app/docs/validacao-fase-7-bloco-6.md).
- **Verificações:** preflight passou com três avisos; SQL local já
  saudável. Snapshot e conferência do bloco aprovados. OpenSpec strict
  aprovado antes da implementação e no fechamento. Integrações dirigidas
  de retomada e retenção **20/20**, com SQL descartável e transporte
  controlado (`.tmp/verificacao/20261130-223521-111118/`).
  Build do harness sem erros/avisos; qualificação offline com sete
  bloqueios no protetor e 134 negações na retenção; três remoções em
  memória. Scanner oficial passou (`.tmp/verificacao/20261130-224311-117433/`)
  e `git diff --check` passou.
- **Pendências:** 6.1 — confirmação de cadastro por teclado e trilha
  publicada; 6.2 — retomar listagem com máscara de dois dígitos e
  conferir todos os campos e os rótulos de valor; 6.4 — resolver
  separadamente a passagem transversal do deploy antes de exercitar
  PUT/DELETE e provar retenção em R2 somente em chaves novas autorizadas.
  6.5 tem matriz parcial; 6.6 continua sem aceite e não foi reapresentada.
- **Estado real:** patch, evidências e OpenSpec somente no worktree.
  Nenhuma requisição de foto, operação R2, commit, push, PR, merge,
  republicação, abertura do gate, Sync ou Archive. Os cinco objetos
  antigos e os registros remotos preexistentes não foram tocados.

## Bloco 6 — 01/12/2026 (UTC) — homologação parcial; aceite adiado

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema
  `prototype-first`. Worktree `.tmp/worktrees/evidencias-swa-f7/`,
  branch `docs/evidencias-swa-f7`, HEAD `9b66751e2bd759eab3ab22143721fcb5b0540420`.
  Modelo `openai/gpt-6.2-sol-fast`, sem variante informada. Evidências locais
  de 5.5/5.6 preservadas.
- **Progresso e escopo:** **30/36 → 30/36**, snapshot oficial para 6.1–6.6.
  Nenhum checkbox alterado. A próxima tarefa pendente segue 6.1.
- **Decisões via `question`:** homologar com um par sintético novo,
  inativar/ocultar pela API e revogar as sessões. Autorização separada
  para preparar o `.env` local existente e iniciar SQL do compose.
  Nova autorização para somente mais um par após corrigir a data do
  executor, sem novos uploads. Após apresentação dos resultados e das
  lacunas, a solicitante escolheu **Adiar aceite F7**.
- **Publicado:** `main`, runs backend `46553970661`/frontend `46554622117`,
  OneDeploy ativo `a149caae1be74808b51baa3e87df0e87` e bundle `main-ZE5VKTL7.js`
  vinculados ao SHA esperado. SWA `Ready`, raiz e health `200`. SHA, deploy,
  bundle e gate em `false` reconferidos ao final. No lote corrigido,
  dois pedidos simultâneos deram `201`/`409`, com uma única locação
  aberta. Devolução/replay preservaram o mesmo demonstrativo, veículo
  disponível e histórico íntegro após ocultação e alterações. Primeiro
  lote não contratou porque usou `Z` em vez do offset de São Paulo.
  Resultados por critério: [evidências do bloco 6](../app/docs/validacao-fase-7-bloco-6.md).
- **Local:** preflight inicial falhou por `.env` ausente/SQL parado/porta
  fechada. Preflight `--subir` aprovado após preparo autorizado; SQL local
  ficou em execução. Restore travado pelo cache passou; `scripts/verificar.sh
  --backend` passou (build sem erros/avisos, domínio **102/102**, aplicação
  **66/66**); integração filtrada `--sem-build` **258/258**, incluindo
  rollback, resultado incerto e retenção/recuperação de fotos com relógio
  controlado. Os logs e limites estão no documento de evidências.
- **Tratamento:** lotes `33f2656dc9` e `04cc0d9d6a`; quatro sessões
  revogadas e bearers recusados. Um contrato ocultado e 27 cadastros
  inativados. Permaneceram quatro empresas/contas, configurações,
  auditoria e histórico, mais o plano Livre usado e seu grupo, protegidos
  por bloqueios da API. Nenhuma foto criada ou removida neste bloco.
- **Pendências:** cobertura publicada de teclado/listagem/agrupamento e
  negativos de devolução; prova publicada dos negativos/limites de fotos
  e ensaio R2 com chaves novas restritas. PUT/DELETE de foto acionam
  retomada transversal que pode processar objetos preexistentes; resolver
  esse bloqueio antes de novo ensaio publicado. A matriz é parcial e o
  aceite explícito deve ser reavaliado após demonstrar os critérios.
- **Encerramento:** OpenSpec strict, conferência do snapshot e verificação
  de diff executadas; scanner oficial sem achados. Sem commit, push, PR,
  merge, Sync, Archive, abertura do gate, republicação ou alterações
  manuais no Azure.

## Bloco 5 — 01/12/2026 (UTC) — smoke 5.6 verificado

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema
  `prototype-first`. Branch `docs/evidencias-swa-f7`, worktree
  `.tmp/worktrees/evidencias-swa-f7/`, modelo `openai/gpt-6.2-sol-fast`,
  sem variante informada. Alterações locais de 5.5 preservadas.
- **Escopo e progresso:** somente 5.6, de **29/36 para 30/36**. Confirmados
  em leitura `main` no SHA `9b66751e2bd759eab3ab22143721fcb5b0540420`,
  backend `46553970661`, frontend `46554622117` e gate em `false` antes
  e depois. SWA `Ready`, OneDeploy ativo e health HTTP 200.
- **Decisões via `question`:** smoke com duas empresas sintéticas, inativação
  de veículos/grupo e revogação de sessões. Uma única nova tentativa com
  outro par foi autorizada após a primeira falha de coleta. A solicitante
  confirmou no painel R2 do bucket publicado `r2.dev` desativado e nenhum
  domínio personalizado ativo.
- **Verificações:** `scripts/preflight.sh` saiu com código 1 por `.env`
  ausente, SQL local parado e porta 1433 fechada. O smoke usou somente
  a aplicação publicada; nenhum serviço local iniciado. Snapshot oficial
  do bloco 5: **29/36** e 5.6 única tarefa pendente do bloco. Conferência
  do snapshot, OpenSpec `validate --strict` e `git diff --check` passaram;
  `instructions apply` confirmou 5.6 marcada e **30/36**.
  `scripts/verificar.sh --segredos` passou; sem senha SA disponível, a
  varredura por esse valor foi ignorada (`.tmp/verificacao/20261130-201406-45195`).
- **Execução:** lote `6f86bb531c`: registro **201**, login e sessão SQL
  **200** em ambas as empresas; preflight da origem aprovada e ausência
  de CORS para origem indevida; ETag exposto e atualizado. JPEG orientado
  e PNG com alpha reencodificados e lidos pela empresa A no App Service
  Windows, com metadados/nome originais removidos e dados dos veículos
  preservados. API anônima **401** e empresa B **404** para as duas fotos;
  R2 S3 direto **400 `InvalidArgument`** em ambas, sem imagens/redirect,
  complementado pela confirmação do painel. Os cookies de afinidade
  do App Service foram emitidos, mas não armazenados nem enviados pelo
  Chromium nas chamadas verificadas.
- **Tratamento e limitações:** dois veículos e um grupo inativados
  (**204**, depois **404**); sessões revogadas (**204**, depois **401**).
  Contas e empresas do lote permanecem. O lote `cf84ceaf2e` pode ter
  deixado duas contas/empresas: o verificador interrompeu a coleta dos
  status dos dois registros ao encontrar cookies de afinidade; nenhum
  login ou cadastro de frota foi tentado nesse lote. Objetos do smoke
  seguem a retenção da aplicação; expurgo físico não foi verificado.
  [Evidências completas](../app/docs/validacao-fase-7-bloco-5.md#56--smoke-da-aplicação-publicada).
- **Estado real:** somente registros locais sem commit, push, PR ou merge.
  Sem alteração manual no Azure, republicação ou mudança no gate. Bloco 6
  e aceite F7 pendentes de sessão e autorização próprias.

## Bloco 5 — 01/12/2026 (UTC) — 5.5 publicada e verificada

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema
  `prototype-first`, modelo `openai/gpt-6.2-sol-fast`, sem variante informada.
  Registros locais em `docs/evidencias-swa-f7`; checkout anterior preservado.
- **Merge:** autorizado via `question`; o
  [PR #15](https://github.com/nataliavieirab/locadora-de-veiculos/pull/15)
  foi integrado por rebase em `2026-12-01T01:30:40Z`. A `main` passou a
  `9b66751e2bd759eab3ab22143721fcb5b0540420`, com a correção do SWA.
- **Backend:** autorização separada via `question`; o agente disparou
  [Backend manual `46553970661`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46553970661)
  na `main`, no SHA integrado. Passaram checksum, migrations, grants/login
  contido, App Settings, OneDeploy ativo e `/health` HTTP 200. Regra
  temporária removida; gate fechado e confirmado antes do frontend.
- **Frontend:** após autorização própria via `question`, o agente publicou
  pelo [run `46554622117`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46554622117),
  no mesmo SHA, com `backend_run_id=46553970661`. SWA Free em `Ready`,
  [URL pública](https://yellow-ground-054423910.3.azurestaticapps.net/) com
  HTTP 200, assets e rotas verificadas; API e assets ausentes retornaram 404.
  O bundle distribuído passou pela busca de URLs locais e padrões de
  credenciais. O Chromium confirmou destinação HTTPS direta sem cookies
  por uma chamada interceptada; nenhuma autenticação real foi executada.
- **Encerramento:** GitHub confirmou `F7_PUBLICACAO_LIBERADA=false` e o
  mesmo SHA da `main`. **29/36**; 5.5 marcada, 5.6 e bloco 6 não iniciados.
  [Evidências do bloco](../app/docs/validacao-fase-7-bloco-5.md).
  Registros locais sem commit ou PR de evidências; publicação não equivale
  a homologação.
- **Preflight e progresso inicial:** snapshot oficial do bloco 5, **28/36**.
  SQL local parado e porta 1433 fechada no preflight; nenhum serviço local
  iniciado. A etapa remota não usa o SQL local.

## Bloco 5 — 01/12/2026 (UTC) — backend no novo SHA; 5.5 bloqueada no SWA

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema
  `prototype-first`, modelo `openai/gpt-6.2-sol-fast`, sem variante informada.
  Registros locais em `fix/publicacao-swa-f7`, baseada no merge
  do [PR #14](https://github.com/nataliavieirab/locadora-de-veiculos/pull/14).
- **SHA integrado:** `c327d8a3f1939ad561ebf8f614336f7ef18bb885`. O PR
  corrigiu o lockfile e versionou evidências anteriores. O diff não altera
  backend ou workflows.
- **Backend:** após autorização via `question`, a solicitante disparou
  [run `46551436369`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46551436369)
  na `main`, tentativa 1. Sucesso: pacote/checksum, migrations, grants/login
  contido, App Settings e cleanup. A abertura SQL recuperou após duas
  ocorrências `-2`; não houve replay de migrations. Deploy OneDeploy
  `703e53f621c74f88a123e3aecb4f35bc` ativo, `/health` HTTP 200 e nenhuma
  regra temporária do run ou regra geral Azure. Gate restaurado e lido em `false`.
- **5.5:** após autorização separada via `question`, a solicitante disparou
  [run `46552454837`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46552454837),
  no mesmo SHA com referência ao backend `46551436369`. `npm ci`, build e
  inspeção do bundle passaram no runner; o upload falhou na validação de
  `navigationFallback.exclude` porque `/*.*` tem dois curingas.
  Os inputs `skip_api_build` e `production_branch` geraram aviso separado.
  SWA Free ainda `WaitingForDeployment`. Gate voltou a `false`, confirmado
  em leitura com `main` no SHA acima. Ver
  [evidências](../app/docs/validacao-fase-7-bloco-5.md#nova-tentativa-após-o-pr-14--build-aprovado-swa-rejeitou-a-configuração).
- **Correção local:** fallback com um curinga por exclusão, preservando
  assets e rotas da SPA; verificador atualizado e inputs não reconhecidos
  removidos. Build, inspeção de 34 arquivos, três cenários negativos
  do verificador e 15 testes de publicação passaram em ambiente local.
- **Progresso:** **28/36**, 5.5–5.6 abertas. Após revisão e integração da
  correção, publicar backend/frontend no mesmo SHA, com autorizações
  separadas. 5.6 e bloco 6 não iniciados; sem alterações manuais no Azure.

## Bloco 5 — 01/12/2026 (UTC) — correção local de 5.5 validada

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
  Modelo `openai/gpt-6.2-sol-fast`, sem variante informada.
- **Correção:** `app/frontend/package-lock.json` regenerado com a resolução
  padrão de peer dependencies do npm. A alteração reposiciona dependências
  `@emnapi/*` sem introduzir versões nem alterar `package.json` ou workflows.
- **Validação em cópia limpa:** Node `24.21.0`, npm `11.19.0`, configuração de
  usuário desativada e `legacy-peer-deps=false`. `npm ci --offline` instalou
  284 pacotes pelo cache; `scripts/verificar.sh --front-build` e o inspetor
  do bundle passaram (34 arquivos). O build usou a origem HTTPS aprovada da
  API. Essas verificações são locais.
- **Preservação:** a solicitante autorizou via `question` copiar a correção e
  os registros versionáveis para `fix/publicacao-frontend-f7`, criada de
  `origin/main` em `45d8c3cf1d40d60d3612fdb84982ab7dbbf28585`, e fazer dois
  commits locais. O checkout `feat/fase-7-publicacao` e seus arquivos locais
  foram preservados; `.playwright-mcp/` não faz parte da entrega.
- **Próxima etapa:** integrar por PR autorizado. A 5.5 permanece aberta;
  publicar o backend no novo SHA integrado e comprovar a 5.5 no mesmo SHA,
  com autorizações independentes. Última leitura: gate fechado.
  Sem novo dispatch, alteração manual no Azure, 5.6 ou bloco 6 neste recorte.

## Bloco 5 — 01/12/2026 (UTC) — 5.4 concluída, 5.5 bloqueada no `npm ci`

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
  Checkout `feat/fase-7-publicacao`, HEAD `36aa484`; modelo `openai/gpt-6.2-sol-fast`,
  sem variante informada. Alterações preexistentes preservadas.
- **Escopo e progresso:** 5.4 e primeira tentativa de 5.5; **28/36**, antes 27/36.
  Somente 5.4 marcada nesta etapa. 5.6 e bloco 6 não iniciados.
- **5.4:** [Backend manual `46540223516`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46540223516),
  tentativa 1, sucesso na `main`, SHA `45d8c3cf1d40d60d3612fdb84982ab7dbbf28585`.
  Checksum do ZIP, migrations, grants, login contido, mescla e conferência de
  App Settings e cleanup confirmados pelos logs. Em leitura independente:
  OneDeploy `7bdae18f9a5f4e8cbe9a68091e9e8066` ativo, `/health` HTTP 200,
  nenhuma regra do run ou regra geral Azure. Ver
  [evidências do bloco 5](../app/docs/validacao-fase-7-bloco-5.md#54--backend-publicado).
  Nenhuma republicação do backend.
- **5.5:** GitHub confirmou inicialmente `F7_PUBLICACAO_LIBERADA=false` e `main`
  no mesmo SHA do backend. Após autorização separada via `question`, a
  solicitante liberou o gate e disparou
  [Frontend manual `46548627538`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46548627538)
  na `main`, no mesmo SHA. O job passou pelo gate e confirmou
  `backend_run_id=46540223516`, mas `npm ci` falhou com `EUSAGE` no lockfile
  (`@emnapi/*`); o upload foi pulado. SWA Free `locadora-web-f7` permaneceu
  `WaitingForDeployment`. A URL respondeu HTTP 200 sem a SPA; assets, rotas,
  chamadas HTTPS e conteúdo do bundle distribuído seguem sem comprovação.
- **Gate e retomada:** a solicitante restaurou `F7_PUBLICACAO_LIBERADA=false`
  via `question`, confirmado em leitura, com a `main` ainda no SHA acima.
  Diagnosticar/corrigir `npm ci` em recorte autorizado; se a correção mudar
  o SHA da `main`, manter o gate fechado até autorização própria e evidência
  de backend publicado naquele SHA. Não repetir o run falho às cegas.
- **Verificações locais:** snapshot oficial delimitou 5.1–5.6. O preflight
  falhou com SQL local parado e porta 1433 fechada, além do aviso sobre o
  working tree preexistente. Nenhum serviço local iniciado; o registro de
  evidências remotas não depende de SQL local. OpenSpec strict,
  `--conferir` do bloco, `git diff --check` e o scanner oficial de segredos
  aprovados (log do scanner: `.tmp/verificacao/20261130-185337-12261`).
- **Estado real:** sem commit, push, merge ou alteração manual no Azure.
  Health de processo não substitui smoke ou homologação.

## Bloco 5 — 30/11/2026 — SQL e App Settings aprovados, deploy do ZIP bloqueado

- **Escopo:** nova execução de 5.4 na `main`. A solicitante operou o GitHub;
  o agente consultou GitHub e Azure em leitura. Checkout `feat/fase-7-publicacao`,
  modelo `openai/gpt-6.2-sol`, variante não exposta.
- **Diagnóstico SQL:** PR #11 pronto para revisão após build, 102/102 testes
  de domínio, 66/66 de aplicação, 40/40 de integração dirigidos e 34/34 de
  operação local. A solicitante integrou o PR; GitHub confirmou a `main` no
  SHA `8e5875cba7cb9cc4cf7e3353781143604b57d29f`.
- **Execução:** com autorizações de 5.4 e de dispatch via `question`, a
  solicitante definiu a variável como `true` e iniciou o
  [run `46535714975`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46535714975),
  tentativa 1, no SHA acima. Empacotamento, verificação do ZIP, login OIDC,
  abertura da regra, migrations, grants, login runtime, cleanup e mescla
  de App Settings aprovados. O backend atingiu estado parcial durável no SQL
  e nos settings. A action `azure/webapps-deploy@v3` falhou na obtenção do
  contexto CLI (`No credentials found`), antes do envio do ZIP; health pulado.
- **Causa do erro atual:** `AZURE_CORE_OUTPUT=none` no job suprime a saída
  de `az account show` e `az cloud show`. A action usa `JSON.parse` nessas
  saídas capturadas internamente, sem solicitar `--output json`. O bundle
  upstream da action confirma esse fluxo; a CLI local retornou zero bytes
  com `none` e JSON quando solicitado explicitamente. A configuração deve
  ser corrigida somente no step de deploy, preservando os demais controles.
- **Encerramento:** cleanup verificado também por inventário Azure (uma
  regra restante, nenhuma regra deste run e nenhuma regra geral Azure).
  A solicitante voltou a variável para `false` via `question`, valor
  confirmado em leitura. **27/36**; 5.4–5.6 abertas, bloco 6 não iniciado.
  Retomar pelo ajuste do step e pela conferência do estado parcial antes
  de autorizar outro dispatch. Sem rollback, reexecução, frontend ou smoke.

## Bloco 5 — 30/11/2026 — manutenção SQL avançou até a abertura

- **Escopo:** nova tentativa de 5.4 após redefinição autorizada da senha do
  administrador SQL no Azure e atualização manual dos dois secrets de conexão
  no GitHub. A solicitante operou os portais; o agente confirmou os horários
  dos secrets em leitura, sem acesso aos valores. Checkout `feat/fase-7-publicacao`,
  modelo `openai/gpt-6.2-sol`, variante não exposta.
- **Execução:** após autorização via `question`, a solicitante liberou a
  variável e disparou o
  [run `46533191809`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46533191809)
  na `main`, SHA `e7115e7e825a5b1347612e4941805eea65ff4e95`, tentativa 1.
  Pacote, verificação do ZIP, login OIDC e abertura da regra temporária
  aprovados. A manutenção passou pela validação inicial das strings e falhou
  na fase `abertura`, que inclui conexão de manutenção e verificação do
  catálogo/EngineEdition. A execução não entrou na fase de migrations nem
  iniciou preparação do usuário runtime. Settings, deploy e health pulados.
- **Diagnóstico somente leitura:** Azure Monitor registrou um `40613` na
  janela da tentativa, compatível com indisponibilidade transitória/retomada
  do serverless. A métrica agregada não identifica o erro final do runner;
  não retornou pontos positivos para erros do usuário ou bloqueios de firewall
  na janela consultada. O banco foi encontrado `Online` após a execução, com
  `useFreeLimit=true` e `AutoPause`. A rotina já repete somente `40613` na
  abertura; o log não informa número SQL da exceção final nem distingue a
  abertura da conferência do destino.
- **Cleanup e encerramento:** step de cleanup aprovado e leitura Azure
  confirmou nenhuma regra do run, uma regra restante e nenhuma regra geral
  Azure. A solicitante restaurou `F7_PUBLICACAO_LIBERADA=false` via `question`;
  o valor foi confirmado. Progresso **27/36**, 5.4–5.6 abertas. Sem nova
  tentativa, deploy, frontend, smoke ou início do bloco 6. Retomar pelo
  diagnóstico da abertura SQL antes de autorizar outro dispatch.

## Bloco 5 — 30/11/2026 — pacote Windows aprovado, 5.4 bloqueada na manutenção SQL

- **Escopo:** a solicitante operou o GitHub; o agente consultou GitHub e Azure
  em leitura. Checkout local `feat/fase-7-publicacao`, HEAD `36aa484`; modelo
  `openai/gpt-6.2-sol`, variante não exposta. Progresso **27/36**, 5.4–5.6 abertas.
- **Correção do empacotamento:** PR #10 integrado na `main` em
  `e7115e7e825a5b1347612e4941805eea65ff4e95`. Com a variável de publicação em
  `false`, a solicitante autorizou, disparou e confirmou o
  [run `46528723397`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46528723397)
  só para empacotar. Job Windows `empacotar` e upload do artefato aprovados;
  job `publicar` pulado. Isso resolveu o bloqueio `NU1004` anterior.
- **5.4 — tentativa de publicação:** após autorização separada via `question`,
  a solicitante salvou `F7_PUBLICACAO_LIBERADA=true` e disparou o
  [run `46529390255`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46529390255)
  na `main`, no mesmo SHA (tentativa 1). Empacotamento, verificação do ZIP
  transferido, build da manutenção, login Azure e abertura da regra temporária
  passaram. O step de migrations/runtime emitiu `Configuração ou inicialização
  de manutenção inválida; valores privados omitidos.` antes de reportar
  qualquer fase SQL. Nenhuma migration foi confirmada. Configuração, deploy
  e health foram pulados.
- **Cleanup e encerramento:** o step de remoção da regra temporária passou.
  A leitura do firewall do SQL confirmou uma regra restante, nenhuma regra
  do run e nenhuma regra geral Azure. Via `question`, a solicitante restaurou
  `F7_PUBLICACAO_LIBERADA=false`; o valor foi confirmado no GitHub.
- **Retomada:** conferir em canal privado a sintaxe dos secrets
  `LOCADORA_MANUTENCAO_CONEXAO` e `LOCADORA_RUNTIME_CONEXAO` contra a
  allowlist de `ConfiguracaoManutencao.cs`, antes de qualquer novo dispatch.
  O formato do administrador cadastrado no Azure é compatível, mas os valores
  dos secrets não foram lidos e a opção ou campo rejeitado não pôde ser
  identificado pelo log. Nenhum secret foi alterado nesta sessão, e não
  houve nova tentativa, frontend, smoke ou início do bloco 6.

## Bloco 5 — 30/11/2026 — merge confirmado, 5.4 bloqueada no empacotamento

- **Escopo:** merge do PR #9 e início de 5.4. A solicitante operou o GitHub;
  o agente consultou em leitura. Branch local `feat/fase-7-publicacao`, HEAD
  `36aa484`; modelo `openai/gpt-6.2-sol`, variante não exposta.
- **Preflight e progresso:** `scripts/preflight.sh` aprovado, SQL local
  saudável e um aviso sobre alterações preexistentes. `scripts/progresso-apply.sh
  fase-7-homologacao-publicacao --bloco 5 --snapshot` delimitou 5.1–5.6.
  Progresso **27/36**: 5.1–5.3 concluídas anteriormente; 5.4–5.6 abertas.
- **Revisão e merge:** PR #9 aberto, sem conflitos, reviews ou checks de CI
  reportados. A proteção da `main` não exigia aprovação nem checks e permitia
  somente `Rebase and merge`. Via `question`, a solicitante aceitou as evidências
  locais registradas no PR (15/15 testes) para este merge e confirmou sua
  execução. GitHub confirmou `MERGED` às `2026-11-30T22:12:52Z`; a `main` estava
  em `bd09a1622c8cc67ac9fdf091d1b4511ee9baaadc`, com o workflow corrigido.
- **Autorizações:** `F7_PUBLICACAO_LIBERADA` permaneceu ausente durante o merge.
  Após autorização de 5.4 via `question`, a solicitante criou a variável com
  valor `true`. Depois autorizou separadamente e executou um dispatch de
  **Backend manual** na `main`, com `publicar=true` e `gates_aprovados=true`.
- **5.4 — resultado:** [run `46525491342`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46525491342),
  tentativa 1, `workflow_dispatch` no SHA acima. A solicitante confirmou a falha
  via `question`; o GitHub registrou `failure`. O job `empacotar` falhou no step
  `Pacote e inventário do mesmo SHA`: o `dotnet restore --locked-mode` no runner
  Windows retornou `NU1004` para API, Domain, Application e Infrastructure.
  O restore pediu `win-x64`, ausente dos identificadores de runtime dos lockfiles.
  O upload do artefato e o job `publicar` foram pulados. O run não chegou a OIDC,
  firewall, migrations, App Settings, deploy ou health.
- **Estado ao encerrar:** `F7_PUBLICACAO_LIBERADA=true` na última leitura.
  Nenhuma alteração de código ou de tarefas, commit, push, nova tentativa,
  publicação de frontend ou smoke nesta sessão. Bloco 6 não iniciado. A retomada
  começa pelo bloqueio de restore em 5.4; frontend e smoke aguardam backend
  publicado e verificado, com suas autorizações próprias.

## Bloco 5 — 30/11/2026 — 5.2 e 5.3 concluídas

- **Escopo:** somente 5.2 e 5.3 de `fase-7-homologacao-publicacao`. A solicitante
  opera o Portal e o GitHub; o agente consulta em leitura. Branch
  `feat/fase-7-publicacao`, HEAD `36aa484`; modelo `openai/gpt-6.2-sol`,
  variante não exposta. Alterações locais preexistentes preservadas.
- **Decisões confirmadas via `question`:** sufixo `f7`; em Canada Central,
  `rg-locadora-producao`, plano `asp-locadora-f1`, Web App `locadora-api-f7`
  (Windows F1, .NET 10 LTS, worker x64), servidor `locadora-sql-f7` e banco
  `LocadoraDb` (oferta gratuita serverless, `useFreeLimit=true`, `AutoPause` ao
  esgotar). Em Central US, `locadora-web-f7` (SWA Free, sem API vinculada nem
  deploy automático). Produção permanece com publicação manual pelos workflows
  do projeto. Reutilização aprovada do bucket privado `locadora-veiculos-dev`,
  preservando objetos; não houve nova conferência do R2 neste recorte.
- **5.2 — evidências:** a solicitante criou `rg-locadora-producao`. `az group show`
  confirmou `canadacentral` e `Succeeded`. O Review do Portal mostrou Windows,
  Free, .NET 10 LTS, Application Insights desativado, autenticação básica
  desativada e deploy contínuo não habilitado. Esses dados eram da proposta,
  sem comprovação de worker x64 em um recurso criado.
- **Bloqueio inicial em Canada Central:** na criação da API, o Portal exibiu à solicitante
  `Operation cannot be completed without additional quota`: limite/uso de
  instâncias F1 **0/0**, necessário **1**. `az appservice list-locations --sku F1`
  lista Canada Central, mas o catálogo não comprova cota da assinatura.
  `az resource list` e `az deployment group list` retornaram listas vazias
  para o grupo após o bloqueio. Nenhum recurso além do grupo havia sido criado.
- **API em Canada East:** a solicitante pediu para tentar outra região. A
  primeira implantação pelo Portal criou somente `locadora-api-f7`, no plano
  existente `notekeeper/notekeeper-fullstack` (F1) e em 32 bits. A solicitante
  criou `asp-locadora-f1`, confirmado `Ready`, Windows F1, em Canada East.
  Como a troca direta não apresentou o plano próprio, a solicitante confirmou
  que o Web App estava vazio e autorizou sua recriação. Ela excluiu somente
  `locadora-api-f7` e o recriou no plano próprio. O inventário intermediário
  confirmou que ambos os planos continuaram presentes e o Notekeeper manteve
  um app. `az webapp show` confirmou a API `Running`, no `asp-locadora-f1` do
  grupo da Locadora, em Canada East e com HTTPS obrigatório. Após a gravação
  do ajuste pela solicitante, `az webapp config show` confirmou `.NET v10.0`,
  `use32BitWorkerProcess=false` (x64 configurado) e `scmType=None`. Metadados
  de configuração não comprovam execução do código da Locadora.
  Políticas SCM e FTP de autenticação básica confirmadas `allow=false`.
- **SQL:** o assistente simplificado indicava acesso geral Azure na criação
  conjunta. A solicitante criou o servidor lógico separadamente com a opção
  desligada e selecionou esse servidor existente na criação do banco gratuito
  vazio. `az sql server show` confirmou `locadora-sql-f7` em Canada Central,
  `Ready`, TLS mínimo 1.2 e acesso público `Disabled`. `az sql db show`
  confirmou `LocadoraDb` `Online`, `GP_S_Gen5_2`, 32 GiB, backup local,
  `useFreeLimit=true` e `freeLimitExhaustionBehavior=AutoPause`; a listagem de
  firewall retornou zero regras. Nenhuma conexão ao banco foi aberta.
- **SWA:** a solicitante criou `locadora-web-f7` com `Source=Other`.
  `az staticwebapp show` confirmou `Central US`, `Free`, sem repositório
  vinculado, `provider=None` e Enterprise-grade edge desativado. A listagem
  ARM `linkedBackends` retornou zero; o subcomando equivalente da CLI
  exige Standard e não foi usado como prova. O inventário final de 5.2
  contém somente site/plano, servidor SQL/banco `LocadoraDb` e `master` de
  sistema, e SWA. GitHub segue com os dois workflows existentes.
- **5.3 — OIDC:** a solicitante confirmou o registro dedicado
  `locadora-github-oidc` e criou a credencial `github-main`. Entra confirmou
  aplicativo single tenant, service principal habilitado, sem senha ou
  certificado, e exatamente uma credencial federada: issuer do GitHub,
  audience `api://AzureADTokenExchange`, subject explícito/imutável do
  repositório e de `refs/heads/main`. O formato foi conferido pela data de
  criação do repositório, configuração padrão no GitHub e IDs públicos; o
  [roteiro operacional](../app/docs/operacao-publicacao.md) foi atualizado.
  Não houve troca real de token por workflow.
- **5.3 — RBAC:** a listagem da identidade confirmou duas atribuições:
  `Website Contributor` no site `locadora-api-f7` e `Locadora SQL Firewall`
  no servidor `locadora-sql-f7`, este conferido pelo ID da definição. O papel
  customizado está disponível para atribuição no grupo da Locadora e contém
  exclusivamente `firewallRules/read`, `/write` e `/delete`, sem `DataActions`.
- **5.3 — firewall SQL:** a API informou apenas um IPv4 de saída atual.
  Após a configuração pela solicitante, o servidor tem acesso restrito por
  regras (`Selected networks` no Portal, `Enabled` na API de controle),
  TLS mínimo 1.2, uma regra `/32` igual ao IPv4 de saída atual da API,
  nenhuma regra `0.0.0.0` e zero regras de rede virtual. Nenhuma conexão SQL
  ou regra temporária do runner foi executada/testada.
- **5.3 — R2:** em conferência manual via `question`, a solicitante confirmou
  que `locadora-veiculos-dev` continua privado, com URL `r2.dev` desativada
  e sem domínio público. Ela criou credencial S3 dedicada com `Object Read &
  Write` limitada a esse bucket; os tokens preexistentes e os objetos foram
  preservados. Não houve consulta direta do agente ao bucket ou teste S3.
- **5.3 — GitHub:** os valores das seis repository variables operacionais
  conferem com os destinos Azure e a origem HTTPS real da API. A leitura
  final confirmou os nomes dos sete repository secrets previstos no roteiro
  e a ausência de `F7_PUBLICACAO_LIBERADA`. A solicitante confirmou o destino,
  TLS e credenciais distintas nas conexões, a credencial administrativa
  somente em `LOCADORA_MANUTENCAO_CONEXAO` e o JSON de App Settings sem
  conexão SQL. A revisão do workflow confirmou que somente a conexão runtime
  será injetada na configuração da API. O GitHub não retorna valores dos
  secrets; a conferência do conteúdo foi da solicitante. O usuário contido,
  os grants SQL, a autenticação real e a aplicação dos settings ficam para
  a execução autorizada de publicação.
- **Verificações locais:** `scripts/preflight.sh` aprovado com um aviso sobre
  alterações preexistentes; SQL local saudável. `scripts/progresso-apply.sh
  fase-7-homologacao-publicacao --bloco 5` e `--snapshot` delimitaram 5.1–5.6.
  `--conferir` aprovado antes e após verificar os recursos e a configuração:
  de **25/36** para **27/36**, com somente **5.2 e 5.3** marcadas.
  `openspec validate fase-7-homologacao-publicacao --strict`,
  `git diff --check` e `scripts/verificar.sh --segredos` aprovados
  (log do scanner: `.tmp/verificacao/20261130-160815-171173`). Sem build
  ou testes de aplicação neste recorte operacional.
- **Estado real:** PR #9 confirmado `OPEN`, fora de Draft, sem merge. Nenhum
  commit, push, dispatch, publicação ou smoke. Tarefas 5.4–5.6 e bloco 6 não
  iniciados nesta sessão. A publicação permanece bloqueada; nenhuma autorização
  posterior foi inferida.

## Retomada 5.2–5.6 — 30/11/2026 — bloqueada na criação/configuração remota

- **Escopo/autorização:** pedido explícito para retomar somente 5.2–5.6 do bloco 5,
  com Azure somente leitura para o agente e criação de recursos pela solicitante.
  Bloco 6 não iniciado; nenhum merge autorizado.
- **Branch/modelo:** `feat/fase-7-publicacao`, base `bd94fdc`; `openai/gpt-6.1-sol`,
  variante não exposta. Preflight aprovado (SQL saudável; aviso do working tree
  preexistente). Snapshot oficial do bloco 5: **25/36**, 5.2–5.6 abertas.
- **Levantamento remoto somente leitura:** assinatura Enabled, mas nenhum recurso
  Locadora no inventário Azure (somente Notekeeper). GitHub com **zero variables e
  zero secrets**; dois workflows ativos. Nada foi criado/alterado.
- **Bloqueio encontrado:** `publicar-backend.yml` na `main` era inválido para o
  GitHub. Run `46478678568` (push, 0s) falhou com "workflow file issue" e o
  workflow aparecia listado pelo caminho. Causa confirmada na documentação
  oficial: `jobs.<job_id>.env` não aceita o contexto `runner`; o job `publicar`
  usava `${{ runner.temp }}` nesse ponto.
- **Correção entregue:** `LOCADORA_FIREWALL_DIARIO` movido para os steps `firewall`
  e `cleanup`, onde `runner` é válido; teste de regressão acrescentado.
  Commit `36aa484`; push da branch; **PR #9** Ready for review (não draft), label
  `bug`, sem merge. Após o push não apareceu novo run de falha por arquivo
  inválido; como o workflow só tem `workflow_dispatch`, arquivo válido não gera run.
- **Verificações reais:** `test_publicacao_bloco4.py` **15/15**;
  `scripts/verificar.sh --segredos` aprovado
  (`.tmp/verificacao/20261130-135213-101209`); `git diff --check` aprovado.
  Sem build, SQL, E2E, dispatch ou actionlint (ausente, não instalado).
- **Decisões aprovadas via `question`:** esquema de nomes/região (RG
  `rg-locadora-producao`; plano `asp-locadora-f1`; app `locadora-api-<sufixo>`;
  servidor `locadora-sql-<sufixo>` e banco `LocadoraDb` em Canada Central; SWA
  `locadora-web-<sufixo>` em Central US; sufixo final definido pela solicitante);
  R2 reutiliza `locadora-veiculos-dev` privado, sem tocar objetos antigos;
  consultas GitHub somente leitura autorizadas.
- **Pendências:** solicitante cria os recursos e configura OIDC/RBAC/firewall/
  secrets/variables; depois o agente confere em leitura SKU/worker x64,
  `useFreeLimit=true`/`AutoPause`, R2 privado e ausência de regra geral. 5.4/5.5
  exigem PR #9 integrado (autorização própria) e `F7_PUBLICACAO_LIBERADA=true`;
  dispatch exige autorização específica. 5.6 exige smoke delimitado com dados
  sintéticos. Nenhum aceite F7 presumido.
- **Estado real:** 5.2–5.6 abertas; nenhum recurso/secrets/dispatch/deploy;
  PR #9 sem merge; bloco 6 não iniciado.

## Preparação local após encerramento — 30/11/2026

- Solicitante autorizou explicitamente iniciar o SQL local para resolver o
  bloqueio do ambiente antes de retomar pendências do bloco 5.
- `scripts/preflight.sh --subir` executado: SQL iniciado/saudável, porta 1433
  acessível, preflight aprovado com um aviso do working tree documental existente.
  Nenhuma alteração descartada e nenhum recurso Azure consultado/alterado
  nessa preparação.
- Progresso permanece **25/36**; nenhuma tarefa 5.2–5.6 executada ou marcada.
  Não houve deploy, Actions, commit, push, PR, merge, Sync ou Archive.
- Esse preparo local não reabre o Apply encerrado: retomar somente as pendências
  do bloco 5 em nova sessão, lendo esta retomada e delimitando o bloco pelo
  script oficial. Preservar Azure somente leitura para o agente e obter
  autorizações específicas posteriores. Bloco 6 não iniciado.

## Bloco 5 — 30/11/2026 — encerramento parcial após levantamento 5.1

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
- **Branch:** `feat/fase-7-publicacao`, criada da main atualizada por fetch/ff-only,
  SHA `bd94fdc8d2cd50898c422db5fe30ca4c66ecdb14`. PR #8 confirmado MERGED em
  `2026-11-30T17:55:34Z`, mergeCommit igual à base. Working tree inicialmente
  limpo; branch `feat/fase-7-homologacao-publicacao` preservada.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante não exposta, sem troca.
- **Progresso:** **25/36**, início 24/36; somente **5.1 concluída**. 5.2–5.6
  abertas; bloco 6 não iniciado. Snapshot oficial delimitou 5.1–5.6; não
  confundir encerramento desta sessão parcial com conclusão do bloco inteiro.
- **Autorizações/decisões:** preparação Git autorizada no pedido; consultas
  somente leitura Azure/R2/GitHub aprovadas via `question`. Navegador sem sessão
  Azure e Cloudflare 403; solicitante não conseguiu interagir com essas abas.
  Instalação oficial da CLI Azure autorizada e executada pela solicitante no
  terminal após corrigir seu apt/remover Beekeeper. CLI 2.93.0 conferida pelo
  agente. Device code recusado por Security Defaults; login normal pelo navegador
  concluído pela solicitante, sem relaxar políticas. Não reproduzir códigos,
  tokens, email ou identificadores de autenticação nas evidências.
- **Restrição vigente:** a solicitante determinou que Azure seja somente consulta
  e diagnóstico. Ela mesma criará recursos e escolherá/conferirá planos gratuitos;
  nenhuma mutação Azure, configuração, RBAC/credencial, deploy ou Actions
  autorizada por consequência do acesso. Primeiro executar apenas levantamento 5.1.
- **Realizado:** inventário e catálogos Azure reais; assinatura Enabled, F1
  Windows disponível, catálogo .NET 10, SWA Free e SQL serverless gratuito/
  AutoPause observados no outro projeto. Recursos Notekeeper somente lidos,
  não reutilizados/alterados. A configuração do site existente é 32 bits, não
  prova x64 da Locadora; Microsoft documenta suporte x64/F1, futuro worker
  precisará de configuração/prova real em 5.2/5.6.
- **Região/cotas:** banco gratuito existente em Canada Central; documentação
  atual vincula a região dos novos bancos gratuitos à do primeiro da assinatura.
  Serverless GP_S_Gen5_2/AutoPause disponível nessa região. Plano API Canada
  Central é candidato, não escolha aprovada; nomes/regiões finais pela solicitante.
  Nenhum recurso Locadora identificado no inventário Azure. Não garantir
  capacidade, gratuidade futura, SLA ou cota financeira com base no catálogo.
- **R2 manual:** evidências fornecidas pela solicitante via `question`, não
  acesso direto do agente: único bucket `locadora-veiculos-dev`, WNAM/Standard,
  r2.dev desativado, sem domínio público/CORS/lock; somente abort de multipart
  incompleto, prazo desconhecido, sem expiração visível de objetos concluídos.
  Overview agregado 24/11–24/12: oito objetos/1,24 MB, A=113/B=87; Billing
  A=105/B=77, 0 GB-months exibidos, zero unidades faturáveis, US$ 0,00.
  Período Billing não visível; divergência registrada sem causa presumida.
  Franquia Standard 10 GB-mês/1 milhão A/10 milhões B; excedentes cobrados.
  Não tocar objetos antigos nem contratar serviço pago.
- **GitHub:** repositório público/main; dois workflows manuais ativos; listagens
  de nomes de variables/secrets vazias. Nenhum valor de segredo consultado;
  nenhum dispatch. Runners padrão públicos gratuitos conforme documentação,
  sem garantir orçamento/armazenamento agregado da conta.
- **Evidência detalhada e orientações:** `app/docs/validacao-fase-7-bloco-5.md`.
  Alterado somente esse documento, tarefas/estado da Change e esta retomada;
  sem código da aplicação, PRD ou TDD alterados.
- **Verificações reais:** preflight inicial aprovado, zero avisos; snapshot
  oficial bloco 5 aprovado. Após instalação CLI, preflight repetido falhou:
  SQL local exited/porta 1433 fechada, um aviso do working tree. Não houve
  `--subir`, investigação por tentativa/erro nem implementação subsequente;
  somente consolidação documental de consultas já feitas. OpenSpec Apply final
  confirmou 5.1 done/25 de 36; `--conferir` bloco 5 aprovado, sem marcação
  externa; validação OpenSpec strict aprovada. `git diff --check` aprovado antes
  deste registro final. Scanner `scripts/verificar.sh --segredos` pelo
  `verificador` aprovado, log `.tmp/verificacao/20261130-132740-89135`,
  anterior à consolidação final documental; scanner limitado, não auditoria
  exaustiva. Nenhum build, suíte SQL/backend/frontend/E2E ou smoke remoto rodado.
- **Delegação:** `explorador` localizou instruções/roteiros somente leitura;
  `verificador` executou apenas scanner oficial, sem Azure ou edição.
- **Pendências:** validação manual do levantamento; nova sessão para retomar
  somente o restante do bloco 5. Preflight precisa passar; iniciar SQL local
  exige autorização própria. Solicitante cria recursos gratuitos com revisão
  de nomes/regiões/opções, sem deploy automático ou serviços adicionais.
  5.3 exige configuração segura por responsável/autorização própria; 5.4/5.5
  exigem autorizações separadas de dispatch na **main**, preservando o mesmo
  SHA exato backend/frontend. Conferir main novamente antes de operar.
  5.6 exige smoke delimitado com dados sintéticos; nenhum aceite F7 presumido.
- **Estado real:** sem commit, push, abertura/atualização de PR, merge, Sync,
  Archive, recurso remoto criado/alterado ou deploy nesta sessão. Arquivos
  locais novos de navegador em `.playwright-mcp/` preservados e não preparados
  para commit; podem conter metadados de autenticação, não publicar. Não
  apagar sem autorização. Não iniciar bloco 6; encerrar esta sessão aqui.

## Preparação de entrega por PR — 30/11/2026

- **Escopo:** revisar/entregar blocos 1–4; **24/36**, tarefas 1.1–4.6 concluídas,
  5.x/6.x abertas. Qualificação Windows separada retirada; prova real de fotos
  permanece em 5.6/6.4. Sem Actions, Azure/R2, blocos 5/6 ou merge.
- **Branch/modelo:** `feat/fase-7-homologacao-publicacao`, base inicial `main`
  `3c87afe`; `openai/gpt-6.1-sol`, variante não exposta, sem troca.
- **Revisão:** diff completo e arquivos novos/preexistentes, planejamento/TDD,
  PDF, locks, template, PRs/labels, rastreabilidade e evidências inspecionados.
  Cache Python preservado/ignorado; estados obsoletos de implementação no TDD/
  análise reconciliados, sem mudar decisões ou apagar registros históricos.
- **Correção aprovada via `question`:** exclusivamente no validador SQL do
  bloco 2, recusar impersonação específica e grants indiretos por objetos/schemas.
  Sem ampliar permissões. Doze casos regressivos novos e dois existentes afetados
  executados pelo `verificador`: **14/14**, zero falhos/ignorados, build sem
  avisos/erros. Log `.tmp/verificacao/20261130-113101-24617/backend-integracao.log`.
- **Outras verificações:** preflight aprovado com um aviso do trabalho preexistente;
  scanner oficial aprovado antes/depois da correção; varredura ampliada de arquivos
  novos e valores conhecidos sem achados; dez locks NuGet/dois pares npm coerentes;
  diff/OpenSpec strict/conferência snapshot do bloco 2 aprovados, sem checkbox
  alterado. Suítes fotos/frontend/E2E anteriores apenas conferidas nos logs,
  não repetidas. Sem instalação, restore remoto ou serviços iniciados.
- **Delegação real:** `explorador` revisou planejamento/PDF/locks somente em leitura;
  `general` revisou e corrigiu manutenção/testes sob autorização; `verificador`
  conferiu logs e executou scripts oficiais. Inspeção ampliada e diff pelo principal.
- **Evidência consolidada:** `app/docs/validacao-entrega-f7-blocos-1-4.md`.
  Limitações: `actionlint` ausente; sem testes Windows/Actions/serviços reais;
  scanner/PDF não são auditoria exaustiva. F7-01–05 e homologação não concluídos.
- **Autorizações da entrega:** após a revisão e 14/14 testes, a solicitante
  autorizou via `question` somente commits locais focados, incluindo planejamento,
  código, trabalho preexistente/PDF e evidências. Push e abertura do PR ainda
  exigem autorizações posteriores. Base remota consultada coincide com a local,
  sem PR existente para esta branch na consulta inicial.
- **Retomada da entrega:** conferir `git log main..HEAD` e PR da branch para saber
  se os commits/push/PR posteriores foram efetivados; este registro antecede essas
  operações e não é evidência de sucesso delas. Não fazer merge nem continuar 5/6.

## Recorte 3.2 / 4.5 — 30/11/2026 — concluído localmente

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, preexistente; preservadas as demais alterações, incluindo lockfiles/documentação anteriores. PRD/TDD não editados neste recorte.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca.
- **Progresso:** **24/36**, início **22/36**. Somente **3.2 e 4.5** concluídas segundo critérios revisados; 5.x/6.x permanecem abertas. Este foi um recorte único de duas pendências explicitamente autorizado, não uma execução dos blocos 3/4 completos nem continuação dos blocos 5/6.
- **Decisões e autorizações:** Apply exclusivo das duas tarefas conforme revisão de 30/11/2026; sem Actions, Azure/R2, commit/push/PR/merge ou novos blocos. Preflight inicial detectou SQL local parado/porta fechada; via `question`, autorizado `scripts/preflight.sh --subir`, concluído com SQL saudável e um aviso do working tree.
- **Implementado:** retirada a chamada ao ensaio Windows do workflow; job `empacotar` conserva publish/inspeção, ZIP/hash e transferência do mesmo SHA. Publicação mantém sucesso do pacote, main, inputs fechados, variável externa, OIDC só no job remoto, serialização, manutenção, firewall próprio e cleanup. Nome do step de deploy reconciliado com conferidor frontend. Roteiros/contrato/inspetor distinguem inspeção de funcionamento real; ensaio Windows preservado como opcional, não gate. Fotos serão comprovadas em 5.6/6.4 antes do aceite; nenhum teste Windows declarado aprovado.
- **Verificações executadas:**
  - `python3 -m unittest discover -s app/backend/operacao -p 'test_publicacao_bloco4.py' -v` → **14/14**.
  - `python3 -m unittest discover -s app/backend/operacao -p 'test_verificar_pacote.py' -v` → **6/6**, fixtures PE sintéticas; não execução nativa.
  - AST Python, PyYAML dos workflows, `bash -n` dos trechos e empacotador, parser PowerShell do empacotador → aprovados, sem executar os comandos remotos.
  - Coerência de dois pares manifest/lock npm e quatro locks NuGet `src/` → aprovada após corrigir verificador auxiliar que exigia hash de referência de projeto. Sem alterar locks/dependências.
  - `scripts/verificar.sh --segredos` pelo `verificador` → aprovado, `.tmp/verificacao/20261130-111717-16462/`; scanner limitado, não auditoria exaustiva de arquivos novos.
  - `git diff --check` pelo agente principal e espaços finais do recorte incluindo arquivos novos → aprovados.
  - `openspec validate fase-7-homologacao-publicacao --strict` → aprovado.
  - Snapshot/conferência bloco 3 → 23/36 após 3.2; snapshot bloco 4 renovado, conferência → **24/36** após 4.5. OpenSpec Apply confirmou ambas. Comparação com snapshot inicial confirmou apenas essas duas mudanças de checkbox, sem tocar 5.x/6.x.
- **Evidências:** `app/docs/validacao-fase-7-pendencias-3.2-4.5.md`; logs `.tmp/verificacao/f7-pendencias-3.2-4.5/`. Rastreabilidade DT-36/37; F7-PU-01/04/06/07/09/10; F5-FT-02/08 e CA-01/03/10/12.
- **Delegação real:** `explorador` localizou referências antigas somente em leitura. `verificador` executou somente scanner; recusou diff por restrição própria, portanto diff e testes/sintaxe foram verificados pelo agente principal.
- **Riscos e limitações:** `actionlint` ausente, sem instalação. Validações locais não comprovam servidor Actions, resolução das tags, nativos Windows, OIDC/RBAC/firewall/deploy reais ou fotos publicadas. Nenhum novo build backend/frontend, pacote real, SQL/E2E ou suíte inalterada repetido. Risco aceito de descobrir incompatibilidades após deploy; 5.6/6.4 e aceite F7 não podem ser concluídos sem provas reais.
- **Estado real:** alterações locais sem commit, push, PR, merge, Actions, Azure/R2, Sync ou Archive. SQL local iniciado com autorização e mantido em execução. Nenhum F7-01–05 ou homologação marcado.
- **Próximo passo:** em nova sessão, revisar a entrega completa dos blocos 1–4, incluindo arquivos novos/preexistentes, template, rastreabilidade e evidências. Obter autorizações próprias para commit/push/PR e, separadamente, merge condicionado aos gates; não fazer essas operações por consequência deste Apply. Publicação/homologação dos blocos 5/6 exigem sessões e autorizações posteriores. Encerrar este recorte aqui.

## Revisão de planejamento — 30/11/2026 — qualificação separada retirada

- **Escopo autorizado:** pedido explícito de retirar a qualificação Windows separada e verificar fotos na aplicação publicada, aceitando descobrir incompatibilidades somente nessa etapa; conjunto de edições documentais confirmado via `question`.
- **Decisão vigente:** DT-36, design D4/D6, proposta, delta F7-PU-06 e critérios de 3.2/4.5 reconciliados. Retirado o gate de dispatch Windows separado antes do deploy; oferta/runtime/worker x64, inspeção do pacote e testes locais permanecem.
- **Prova futura obrigatória:** 5.6 comprova upload/leitura JPEG/PNG saneados na aplicação publicada; 6.4 cobre negativos, limites e privacidade antes do aceite F7. Falhas impedem homologação; sem remoção de nativos ou crash/OOM deliberados no serviço.
- **Estado real:** revisão documental apenas, modelo `openai/gpt-6.1-sol`, variante não exposta. Nenhum código/workflow/teste executável alterado; nenhum teste Windows executado ou aprovado. Progresso permanece **22/36**, sem checkbox alterado. 3.2/4.5 continuam abertas para adequar roteiro operacional, workflow e testes aos critérios revisados.
- **Validações documentais:** `openspec validate fase-7-homologacao-publicacao --strict` inicialmente apontou texto longo em F7-PU-06; após separar a explicação em cenários, aprovado. `git diff --check` aprovado; `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 3` confirmou **22/36**. Sem build ou testes da aplicação, pois não houve edição executável.
- **Autorizações:** negativas anteriores de commit/push/PR/merge preservadas; dispatch separado deixa de ser necessário. Nenhuma operação Git/GitHub, Azure/R2, instalação ou publicação autorizada/executada por esta revisão.
- **Próximo passo:** implementar somente os critérios revisados de 3.2/4.5 em Apply autorizado. O workflow atual ainda reflete o gate antigo; não tratá-lo como adequado pelo simples ajuste do plano. Não iniciar 5.x/6.x nem preparar integração sem as autorizações aplicáveis.
- **Histórico:** os encerramentos abaixo preservam os gates vigentes à época; a exigência de qualificação Windows separada foi superada por esta decisão, sem reescrever evidências anteriores.

## Bloco 5 — 30/11/2026 — encerrado bloqueado antes da execução

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, preexistente; alterações anteriores preservadas, inclusive PRD/TDD não editados nesta sessão.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** **22/36**, inalterado. Nenhuma tarefa concluída nesta sessão; **5.1–5.6 permanecem abertas**, assim como 3.2/4.5. Nenhum checkbox editado.
- **Tarefas do bloco:** exclusivamente 5.1–5.6, snapshot em `.tmp/apply-bloco/fase-7-homologacao-publicacao-bloco-5.json`.
- **Autorizações e esclarecimento:** pedido explícito somente do bloco 5, sem commit/push/PR. Via `question`, apresentados os gates pendentes; a solicitante pediu orientação para resolvê-los o mais rápido possível. Não forneceu evidência posterior de qualificação/integração nem autorização específica de consulta das contas, provisionamento ou dispatch. Nenhuma aprovação presumida.
- **Implementado neste bloco:** nada; apenas este registro de encerramento. Não criado roteiro substituto, não alterado código/comportamento, não executadas tarefas de outro bloco.
- **Bloqueios:** `tasks.md:59` exige código/workflows integrados por PR autorizado; alterações continuam locais sem commit, conforme status e retomada. Qualificação Windows real de 3.2/4.5 permanece pendente e impede liberar publicação (3.6/4.6). Resolver esses pré-requisitos nesta sessão excederia o escopo exclusivo do bloco 5. A tarefa 5.1 também depende de autorização específica de consulta das contas; nenhum acesso remoto foi tentado.
- **Verificações executadas:**
  - `scripts/preflight.sh` → aprovado, SQL saudável, um aviso de alterações preexistentes; sem `--subir`.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 5 --snapshot` → aprovado, tarefas 5.1–5.6, início 22/36.
  - `git status --short` / `git diff --stat` → branch com trabalho preexistente dos blocos anteriores; sem descarte.
  - OpenSpec list/status/instructions Apply → projeto reconhecido, planejamento completo, schema `prototype-first`, estado ready. Esse estado não substitui os gates operacionais.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 5 --conferir` → aprovado, **22/36**, sem marcação fora do bloco.
  - Nenhum teste, build, scanner ou smoke remoto executado: bloqueio anterior à execução de 5.1; testes locais verdes não repetidos.
- **Delegação real:** `explorador` fez busca somente leitura e confirmou gates/roteiro existente. Não houve verificação de execução independente nem necessidade de `verificador`, pois nenhuma edição de implementação ou teste foi realizada.
- **Pendências e caminho mais rápido:** validação manual deste encerramento pela solicitante; em nova sessão explicitamente autorizada, resolver somente 3.2/4.5 e preparar entrega por PR. O dispatch exige workflow disponível na branch padrão; preparar essa disponibilidade pelo fluxo de revisão/integração autorizado, executar qualificação Windows sem Azure, registrar resultados reais e concluir integração conforme os gates. Commit, push, PR, merge e dispatch exigem autorizações próprias; não prometer concluir todos sem elas.
- **Riscos e limitações:** sem evidência de oferta/elegibilidade real, worker F1 x64/.NET10, SQL contido remoto, permissões, R2 privado ou publicação. Nenhum gate F7/homologação foi marcado; health não foi consultado.
- **Estado real:** sem commit, push, PR, merge, dispatch, consulta a contas, provisionamento, segredo obtido ou recurso remoto alterado nesta sessão. SQL local permaneceu em execução.
- **Próximo passo:** validação manual; resolver os pré-requisitos em sessão nova com autorização específica. Somente depois, em outra sessão autorizada, executar `/apply-bloco fase-7-homologacao-publicacao 5`. Não avançar ao bloco 6; não continuar implementação nesta sessão.

## Bloco 4 — 30/11/2026 — encerrado com qualificação Windows pendente

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, preexistente; alterações anteriores preservadas. PRD/TDD não editados.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** **22/36**. Concluídas somente **4.1–4.4 e 4.6**; **4.5 continua aberta**, assim como **3.2**, cujo checkbox não foi alterado. Bloco não concluído integralmente.
- **Tarefas do bloco:** 4.1–4.6, conforme snapshot aprovado em `.tmp/apply-bloco/fase-7-homologacao-publicacao-bloco-4.json`; início 17/36.
- **Decisões aprovadas:** pedido explícito somente do bloco 4. Via `question`, solicitante autorizou exceção exclusivamente para entradas YAML em `.github/workflows/`, resolvendo conflito com restrição a `app/`. Scripts/testes/documentação da aplicação em `app/`. Mantidas decisões anteriores; sem autorização de dispatch, Azure, instalação de ferramenta/dependência, commit, push ou PR.
- **Implementado neste bloco:** workflows manuais backend/frontend; qualificação Windows sem secrets/OIDC/SQL separada do job remoto; gates main/sucesso/confirmação/variável externa, serialização sem cancelamento; pacote Windows ZIP/SHA256 com inspeção e transferência sem recompilar API; firewall `/32` próprio com diário antes de PUT, confirmação e cleanup `always`; integração de manutenção SQL, mesma fonte de conexão runtime na configuração, deploy e health finito; conferência frontend de backend publicado no mesmo SHA/última tentativa, Node fixado e upload SWA só estático; testes controlados/estruturais e roteiro operacional.
- **Verificações executadas:**
  - `scripts/preflight.sh` → aprovado, SQL saudável, um aviso de alterações preexistentes; sem `--subir`.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 4 --snapshot` → aprovado, janela 4.1–4.6. OpenSpec status/instructions Apply → reconhecido, pronto, planejamento completo, sem impacto visual.
  - `python3 -m unittest discover -s app/backend/operacao -p 'test_firewall_temporario.py' -v` → **7/7**, sem rede; sucesso, descoberta inválida/falha, colisão, PUT incerto/interrupção, cleanup/leitura negados, regra/diário alheios e ausência de autorização.
  - `python3 -m unittest discover -s app/backend/operacao -p 'test_publicacao_bloco4.py' -v` → primeiro import falhou por caminho do próprio teste; após corrigir, **12/12**. Estrutura YAML/guardas/ordem/artefato, runtime/nome de app divergente, redação, resumo parcial, health controlado, ARM 403/404 e evidência backend. Testes verdes anteriores não repetidos.
  - `ast.parse` → sete arquivos Python novos com sintaxe válida; parser PowerShell → novo `empacotar-windows.ps1` válido, sem execução Windows; PyYAML → dois workflows lidos nos testes; `bash -n` dos trechos Bash → válido, sem executar comandos.
  - Integridade estrutural: dois manifests/lockfiles npm coerentes; seis lockfiles NuGet com versões diretas centrais/hashes presentes. Diff dos pins centrais/SDK e locks npm vazio; sem restore/download/upgrade. Não é prova de conteúdo remoto.
  - `scripts/verificar.sh --segredos` → aprovado, `.tmp/verificacao/20261130-085207-45906/`; `git diff --check` → aprovado. Scanner tem cobertura limitada de padrões/arquivos rastreados, não auditoria exaustiva dos novos arquivos.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 4 --conferir` → aprovado, **22/36**, sem checkbox alterado fora do bloco.
- **Delegação real:** `explorador` localizou contratos somente em leitura. `verificador` recusou comandos Python/PowerShell por restrição própria; não executou testes. Verificações acima executadas pelo agente principal, sem alegar revisão independente.
- **Evidências/uso:** `app/docs/validacao-fase-7-bloco-4.md`, `app/docs/operacao-publicacao.md`; entradas `.github/workflows/publicar-backend.yml` e `publicar-frontend.yml`; scripts/testes em `app/backend/operacao/` e `app/frontend/scripts/`. DT-35/37; F7-PU-04/07/09/10.
- **Pendências:** **4.5 e 3.2 abertas** até qualificação Windows real autorizada; ambiente Linux e nenhum dispatch autorizado. `actionlint` ausente, sem instalação. Validar manualmente este bloco antes de qualquer continuação. Publicação bloqueada: `F7_PUBLICACAO_LIBERADA` não foi configurada; nenhum recurso remoto consultado/alterado.
- **Riscos e limitações:** sintaxe/testes estruturais não comprovam Actions, nativos Windows, resolução das actions, OIDC/RBAC, firewall/propagação/cleanup real, SQL contido, App Settings/deploy, health remoto ou SWA. Falha/perda de runner pode impedir cleanup; conferir regra própria manualmente. Nenhuma execução backend/frontend ampla, SQL ou E2E adicional; nenhum F7-01–05/aceite de homologação marcado.
- **Estado real:** alterações locais sem commit, push, PR, merge, Sync ou Archive; sem novas dependências, serviços ou credenciais. SQL local permaneceu em execução.
- **Próximo passo:** validação manual pela solicitante. Qualificação Windows e qualquer próximo bloco somente em sessão nova, com autorização explícita; não continuar nesta sessão.

## Bloco 3 — 30/11/2026 — encerrado com qualificação Windows pendente

- **Change / fase:** `fase-7-homologacao-publicacao` / F7, schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, preexistente; trabalho anterior preservado. PRD/TDD não editados.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** **17/36**. Concluídas somente **3.1 e 3.3–3.6**; **3.2 continua aberta**. Snapshot aprovado; `--conferir` aprovado sem checkbox alterado fora do bloco. Bloco não concluído integralmente.
- **Autorização/decisões:** pedido explícito somente do bloco 3, mantendo decisões do kickoff. Não surgiu decisão arquitetural bloqueante. A solicitante perguntou sobre autorização Windows; foi esclarecida a distinção entre preparar/inspecionar no Linux e executar testes reais em Windows, sem presumir autorização de dispatch ou Azure.
- **Implementado:** perfil/empacotador Release win-x64 framework-dependent sem apphost, exclusões e inspetor estrutural; seis lockfiles NuGet; assembly dedicado que vincula testes de processamento/admissão sem inicializador SQL e script PowerShell com ensaio de nativo realmente ausente em processo novo Windows x64; origem pública de build frontend, pin Node 24.21.0, interceptor testável com origem exata e fallback SWA; configurador App Service Python com mescla, preservação de mapa JWT/configurações, remoção do filho, validação e mensagens sanitizadas; documentação em `app/`.
- **Verificações efetivamente executadas:**
  - `scripts/preflight.sh` → aprovado, SQL saudável, aviso de alterações preexistentes; sem `--subir`.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 3 --snapshot` → aprovado, início 12/36. OpenSpec status/instructions → pronto, planejamento completo, sem impacto de protótipo.
  - Restore API pelo cache: primeiro NU1101 por packs Windows indisponíveis; após desabilitar downloads de runtime/apphost desnecessários, aprovado sem pacote novo. Restore dos dois projetos Windows pelo cache também aprovado.
  - Empacotamento dirigido: primeira inspeção recusou PDB transitivos/nativos; alvo de exclusão corrigido e pacote aprovado. Pacote atual regenerado após alteração do friend assembly, com locked-mode: **59 arquivos**, `web.config`, Skia/SNI PE x64, sem appsettings/PDB/runtime/filho/TurboJPEG; inspeção adicional confirmou MSAL nativo x64. Local `.tmp/pacote-f7-b3-atual/`; hashes/inventário em `app/docs/validacao-fase-7-bloco-3.md`.
  - `dotnet test` somente projeto `Locadora.Processamento.Tests`, Release/win-x64, propriedades do recorte, `--no-restore --list-tests --filter 'FullyQualifiedName~ProcessamentoImagemTests|FullyQualifiedName~AdmissaoImagemTests'` → compilou/descobriu **14 casos**, sem SQL. Não executou esses testes nem repetiu os verdes do bloco 1.
  - Build dirigido do ensaio Windows → aprovado, zero avisos/erros. Fixture PNG inicialmente apresentou CRC IDAT incorreto em verificação independente; fonte corrigida e todos os CRCs confirmados. O ensaio Windows não foi executado.
  - Parser PowerShell e guarda de plataforma → sintaxe válida, Linux recusado antes de restore/teste; `bash -n` do empacotador → aprovado.
  - `verificador`: `scripts/verificar.sh --front --include src/app/core/configuracao.spec.ts --include src/app/core/api.interceptor.spec.ts` → **35/35**, dois specs, `.tmp/verificacao/20261130-083137-35659/`.
  - `verificador`: uma única execução `URL_API_PUBLICA=https://locadora-sintetica.azurewebsites.net scripts/verificar.sh --front-build` → aprovado, `.tmp/verificacao/20261130-083150-35861/`. Origem sintética pública, sem requisição ao destino.
  - Inspeção local do bundle → **34 arquivos**, origem/fallback/exclusões corretos e sem padrões privados conhecidos. Tentativa sem variável recusada; inspetor inicialmente confundiu negação `.localhost` no validador com URL de chamada, foi corrigido e passou sem reconstruir bundle. Subprocesso do build sem origem → exit 1 antes de Angular. Node emite aviso de tipo de módulo inferido ao importar TS, sem falha de build.
  - `python3 -m unittest discover -s app/backend/operacao -p 'test_configurar_app_service.py' -v` → inicialmente **6/6**; um teste de transporte fortalecido reexecutado isoladamente e aprovado; depois de alteração na mescla para preservar nomes literais de settings alheios, os seis testes afetados foram reexecutados, **6/6**. Sem chamadas ARM.
  - `scripts/verificar.sh --segredos` → aprovado, `.tmp/verificacao/20261130-083757-39155/`; `git diff --check` → aprovado.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 3 --conferir` → aprovado, **17/36**, sem checkbox fora do bloco.
- **Evidências/uso:** `app/docs/validacao-fase-7-bloco-3.md` e `app/backend/operacao/README.md`; DT-06/17/36, F7-PU-01/04/05/06.
- **Limitações/pendências:** **3.2 aberta** até execução real autorizada em Windows x64, inclusive carregamento e nativo ausente. Pacote não qualificado, publicação bloqueada. Não comprovados IIS/F1, SWA real, TLS remoto, CORS publicado ou grants runtime por este bloco. Configurador exige conexão runtime já qualificada pela manutenção e serialização externa; PUT incerto exige conferência, sem retry cego. Scanner/padrões não são auditoria exaustiva. Nenhum F7-01–05 ou homologação marcado.
- **Estado real:** alterações locais, sem commit/push/PR/merge/Sync/Archive, novas dependências ou recursos remotos; SQL permaneceu em execução. Nenhuma suíte backend geral, SQL ou E2E foi executada neste bloco.
- **Próximo passo:** validação manual pela solicitante. Qualificação Windows e qualquer outro bloco exigem sessão nova e autorização explícita; não continuar tarefas nesta sessão.

## Bloco 2 — 30/11/2026 — concluído nesta sessão

- **Change / fase:** `fase-7-homologacao-publicacao` / F7; schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, já existente. Alterações preexistentes do bloco 1 e planejamento preservadas; PRD/TDD não editados nesta sessão.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** **12/36 tarefas**, somente **2.1–2.6** acrescentadas às concluídas. Snapshot e `--conferir` do bloco 2 aprovados; nenhuma marcação fora da janela.
- **Decisões/autorização:** solicitante declarou validação manual do bloco 1 e autorizou expressamente somente o bloco 2. Mantidas as escolhas do kickoff. Sem autorização de recursos remotos, dependências adicionais, commit, push, PR ou merge. Não houve decisão bloqueante nova.
- **Implementado:** console de manutenção em `app/backend/operacao/banco-producao/`, referência na solution/testes; destino Azure SQL/TLS/credenciais distintas e ambiente allowlistado, entradas por ambiente e saídas sanitizadas; migrations existentes separadas do runtime; criação condicional do usuário contido sem rotação silenciosa; retry apenas de abertura 40613 (15/30 s), sem downgrade/replay de migration iniciada; matriz explícita de grants e validação efetiva sob impersonação. Testes em `app/backend/tests/Locadora.IntegrationTests/Operacao/` e fábrica opcional de contexto restrito no helper `CenarioLocacoesSql`.
- **Materialização do privilégio mínimo:** prova real confirmou lock `UPDLOCK/HOLDLOCK` sem UPDATE em Empresas; matriz final concede somente INSERT/SELECT(Id) nessa tabela. Guarda também exige SELECT explícito em `sys.sql_expression_dependencies` junto de VIEW DEFINITION (documentação oficial confirmada). Auditorias recebem INSERT/SELECT(Id), sem leitura de valores ou alteração; nenhum DELETE físico ou role ampla.
- **Verificações executadas:**
  - `scripts/preflight.sh` → aprovado, SQL saudável; aviso somente do working tree preexistente. Sem `--subir`.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 2 --snapshot` → janela 2.1–2.6; início 6/36. OpenSpec list/status/instructions → projeto reconhecido, Apply pronto.
  - Restore da solution com `--source "$HOME/.nuget/packages"` → cache local, sem aquisição remota ou versão/pacote adicional.
  - `scripts/verificar.sh --backend`, uma vez pelo `verificador` → build sem avisos/erros, domínio **102/102**, aplicação **66/66**, zero ignorados. Logs `.tmp/verificacao/20261130-080740-21484/`.
  - Integração inicial com `--filtro 'FullyQualifiedName~Operacao.Manutencao|FullyQualifiedName~Operacao.PermissoesSqlTests' --sem-build` → 23 aprovados/3 falhos/26 totais. Logs `.tmp/verificacao/20261130-080843-22391/`. Correções dirigidas: grant de metadados, harness de impersonação sem pooling/REVERT e asserções dos códigos reais de negação.
  - Reexecuções dirigidas intermediárias: SQL 6 aprovados/3 falhos/9 totais (`20261130-081124-23953`); somente três provas falhas, 2 aprovadas/1 falha (`20261130-081240-24777`). A falha restante mostrou que UPDATE(Id) não era necessário ao lock; esse grant foi retirado, não ampliado.
  - Três builds corretivos do csproj IntegrationTests com `--no-restore`, após mudanças de código → todos sem avisos/erros. Domínio/aplicação e os 18 testes de configuração/execução verdes e inalterados não foram repetidos.
  - Integração final `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Operacao.PermissoesSqlTests' --sem-build` → **9/9**, zero falhos/ignorados. Logs `.tmp/verificacao/20261130-081423-25741/`. Consolidado: **27 testes dirigidos distintos aprovados** (18 anteriores inalterados + 9 SQL finais), não uma reexecução integral dos 27.
  - SQL real: **50 negações** verificadas pelo loop, negócio EF/contratação/fechamento/auditoria/lock permitidos sob principal restrito, sequência via DEFAULT, matriz repetida e privilégio excedente recusado, guarda sem metadados/dependência desconhecida bloqueada, migrations repetidas e falha pós-migration preservando sete migrations. Host **Production** contra catálogo vazio não criou tabela.
  - `scripts/verificar.sh --segredos` → aprovado; `.tmp/verificacao/20261130-081451-26105/`. Scanner oficial não é auditoria exaustiva de arquivos não rastreados ou de todos os formatos de segredo.
  - `git diff --check` → aprovado. `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 2 --conferir` → aprovado, 12/36, sem checkbox fora do bloco.
- **Evidências/uso:** `app/docs/validacao-fase-7-bloco-2.md` e `app/backend/operacao/banco-producao/README.md`; DT-34, F7-PU-02/03/04/07.
- **Limitações/pendências:** somente catálogos sintéticos locais e usuário WITHOUT LOGIN sob impersonação; sem usuário/login real, alteração de configuração global do SQL ou acesso Azure/R2. Criação/autenticação contida efetiva, TLS remoto, disponibilidade 40613/AutoPause real e permissões Azure continuam no gate autorizado do bloco 5. As provas de retry/falha de migration são controladas, não falha real do provedor. Nenhum F7-01–05 marcado; Windows, publicação e homologação continuam pendentes.
- **Estado real:** alterações locais sem commit, push, PR, merge, Sync ou Archive; sem novas dependências ou recursos remotos. Catálogos de teste removidos pelas fixtures; SQL local permanece em execução.
- **Próximo passo:** validação manual deste bloco pela solicitante. Outro bloco exige sessão nova e autorização explícita; não continuar nesta sessão.

## Bloco 1 — 29/11/2026 — concluído nesta nova sessão

- **Change / fase:** `fase-7-homologacao-publicacao` / F7; schema `prototype-first`.
- **Branch:** `feat/fase-7-homologacao-publicacao`, HEAD `3c87afe`; `main` é ancestral. Working tree documental preexistente preservado: `docs/tdd.md`, PDF, esta retomada e artefatos da Change. Nenhum desses arquivos foi descartado; PRD/TDD não foram editados nesta sessão.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** **6/36 tarefas**, somente **1.1–1.6** marcadas. Blocos 2–6 não implementados.
- **Decisões aprovadas:** solicitante declarou nesta sessão aprovação integral do planejamento e autorização somente do bloco 1. A aprovação atual prevalece sobre os avisos históricos de “sem aprovação” nos artefatos, preservados como registro da etapa anterior. Via `question`, autorizou iniciar apenas SQL local com `scripts/preflight.sh --subir`. Sem autorização de recursos Azure/R2, publicação, dependências adicionais, commit, push, PR ou merge.
- **Implementado neste bloco:** referências da solution/testes/composição retiram filho/protocolo/TurboJPEG dos alvos mantidos; saneador SkiaSharp 4.157.0 na Infrastructure com assinatura/MIME, JPEG/PNG estáticos, limites de 5 MiB/16 MP, orientação e reencode sem metadados; porta recebe leitura diferida, após autorização e aquisição da vaga por processo, sem fila/dupla aquisição; prazo de 15 s cooperativo ligado à requisição, vaga retida até término real e descarte antes da pendência/storage. Composição, fakes HTTP/SQL, harness E2E e construção do processador nos ensaios R2 adaptados. Nenhum ensaio R2 executado ou objeto remoto alterado. Supervisor/testes antigos preservados em `app/backend/ensaios/Fotos.Qualificacao/historico/`, fora dos alvos atuais; material/licenças históricos mantidos.
- **Verificações executadas:**
  - `scripts/preflight.sh` → bloqueou por SQL parado/porta fechada após reinício; `scripts/preflight.sh --subir`, autorizado via `question` → aprovado com aviso do working tree preexistente.
  - `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 1 --snapshot` → janela 1.1–1.6, 0/36 inicial.
  - `openspec list/status/instructions apply` → projeto reconhecido, planejamento completo, Apply pronto; consulta final confirma 6/36.
  - `dotnet restore Locadora.slnx --source "$HOME/.nuget/packages"` em `app/backend/` → aprovado, somente cache local de pacotes já disponíveis; sem obtenção remota, pacote adicional ou atualização de versão.
  - `dotnet sln Locadora.slnx list` e inspeção de referências → quatro projetos de aplicação e três de testes, sem filho/protocolo/`.native-fotos` nos alvos mantidos.
  - `scripts/verificar.sh --backend`, executado uma vez pelo subagente `verificador` → build sem avisos/erros, domínio **102/102**, aplicação **66/66**, zero ignorados. Logs `.tmp/verificacao/20261129-190633-17261/`.
  - `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Modulos.Fotos' --sem-build` → **73/73**, zero falhas/ignorados; SQL real, nativos Skia Linux reais e controles determinísticos de cancelamento/admissão. Logs `.tmp/verificacao/20261129-190722-18094/`.
  - `scripts/verificar.sh --e2e --grep 'frota sem foto|cadastro com foto|gate CA-01|foto privada|foto:'` → **9/9**, Chromium, storage local, 1440/390/720 px. Logs `.tmp/verificacao/20261129-190840-18821/`.
  - `scripts/verificar.sh --segredos` → aprovado, logs `.tmp/verificacao/20261129-191045-20101/`; scanner oficial limitado aos padrões/rastreamento implementados, não auditoria exaustiva.
  - `git diff --check` → aprovado; `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 1 --conferir` → aprovado, nenhum checkbox fora da janela alterado.
- **Evidências detalhadas:** `app/docs/validacao-fase-7-bloco-1.md`; contrato atual em `app/backend/src/Locadora.Api/Modulos/Fotos/Contrato.md`. Rastreabilidade: DT-29/31/38; F5-FT-02/08 revisados e preservação de F5-FT-01/03–07/09–10; RF-03/06/19 e CA-01/03/10/12.
- **Riscos e limitações:** não há isolamento, teto independente de memória, kill em prazo fixo ou contenção de falha fatal; 15 s são cooperativos, não duração máxima real. JPEG histórico sem scan continua aceito pelo Skia e reencodificado: caracterização explícita, não garantia de integridade estrita. Testes simulados de falha recuperável não são crash/OOM real nem qualificação Windows. Storage local segue Linux; Windows/F1/R2/publicação e homologação continuam pendentes. Nenhum F7-01–05 marcado.
- **Estado real:** alterações locais sem commit, push, PR, merge, Sync ou Archive. SQL local iniciado com autorização; não foi desligado ao final.
- **Próximo passo:** validação manual do bloco pela solicitante. Somente após isso, sessão nova e autorização explícita para `/apply-bloco fase-7-homologacao-publicacao 2`; nenhum próximo bloco nesta sessão.

## Bloco 1 — 29/11/2026 — início

- **Change / fase:** `fase-7-homologacao-publicacao` / F7.
- **Branch:** `feat/fase-7-homologacao-publicacao`.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante não exposta pelo harness, sem troca de modelo.
- **Progresso:** 0/36 tarefas.
- **Tarefas do bloco:** 1.1–1.6, conforme snapshot em `.tmp/apply-bloco/`.
- **Decisões aprovadas:** escolhas de arquitetura via `question` registradas no design; após explicação do planejamento e da separação entre trabalho local e Azure, solicitante declarou “EU AUTORIZO”, aprovando o conjunto e o início do bloco 1. Sem autorização de recursos remotos, publicação, commit, push, PR ou merge.
- **Implementado neste bloco:** nada no registro inicial.
- **Verificações executadas:** `scripts/preflight.sh` aprovado com aviso de working tree contendo o planejamento preexistente; SQL saudável, conexão local disponível. `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 1 --snapshot` delimita seis tarefas. OpenSpec status/instructions apply: pronto, schema `prototype-first`, 0/36.
- **Pendências:** implementar/verificar somente este bloco; testes e gates remotos seguem pendentes.
- **Riscos e limitações:** risco nativo in-process aceito; nenhuma qualificação Windows/F1 presumida.
- **Estado real:** sem commit, push ou PR; alterações documentais preexistentes preservadas.

## Como retomar

1. Ler `AGENTS.md`, este arquivo e os artefatos da Change.
2. Rodar `scripts/preflight.sh`.
3. Conferir o estado mais recente no topo. Antes de qualquer dispatch de frontend, confirmar a integração da correção, obter autorização própria e verificar o mesmo SHA do backend publicado na `main`. Não iniciar 5.6 nem o bloco 6 nesta sessão.
4. Executar somente o bloco autorizado; não repetir testes verdes sem alteração nem assumir autorização operacional/remota.
