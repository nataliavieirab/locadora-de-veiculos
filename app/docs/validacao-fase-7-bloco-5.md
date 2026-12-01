# F7 — bloco 5 — evidências operacionais

## 5.4 — Backend publicado

- [Backend manual `46540223516`, tentativa 1](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46540223516):
  `workflow_dispatch` na `main`, SHA `45d8c3cf1d40d60d3612fdb84982ab7dbbf28585`,
  concluído com sucesso em `2026-11-30T23:54:24Z`. Jobs `empacotar` e
  `publicar` concluídos com sucesso.
- **Pacote:** Release `win-x64`, 58 arquivos, nativos PE x64; SHA256 do
  `api.zip`: `aaf511020b967310600d43b40cd0b2dcb4407c8377176df4e63b0cdf4007288b`.
  O job remoto registrou `api.zip: OK` após a transferência. O digest do
  contêiner de artefato do GitHub, distinto do ZIP interno, coincidiu no
  upload e no download: `2cf645e09406f51c0458975276c1c2e6d71f2ee08b98d1da9b986137adda3773`.
- **SQL:** o log registrou `Migrations confirmadas` e `Manutenção e validação
  concluídas`. No SHA do run, a segunda mensagem só é emitida após
  preparar o usuário contido, aplicar/validar a matriz de grants no banco
  e abrir uma conexão com a credencial de runtime, conferindo banco,
  usuário e ausência de `sysadmin` e `CONTROL` no banco. O log não enumera
  migrations novas nem revela credenciais; não houve nova sessão SQL.
- **Firewall:** login OIDC e abertura da regra própria aprovados; o log
  registrou `Firewall: limpar confirmado`. A listagem em leitura do servidor
  confirmou uma regra restante, zero regras deste run e zero regras gerais
  Azure (`0.0.0.0`).
- **App Settings:** o configurador registrou `App Settings mescladas e
  conferidas; valores omitidos`. Nenhum valor privado foi consultado.
- **Deploy e health:** OneDeploy enviou o `api.zip` conferido ao slot de
  produção de `locadora-api-f7`. O inventário do App Service confirmou o
  deploy `7bdae18f9a5f4e8cbe9a68091e9e8066`, `active=true`, `status=4`.
  O health do workflow passou; uma consulta HTTPS independente e finita
  também confirmou `/health` **HTTP 200**. Isso comprova resposta do
  processo, sem validar jornadas, acesso da API ao SQL/R2 ou fotos.

## 5.5 — Frontend bloqueado antes do upload

- Antes da autorização, o GitHub confirmou `F7_PUBLICACAO_LIBERADA=false`
  e a `main` no SHA `45d8c3cf1d40d60d3612fdb84982ab7dbbf28585`, igual ao backend.
  Após autorização separada via `question`, a solicitante liberou o gate
  e disparou [Frontend manual `46548627538`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46548627538),
  tentativa 1, `workflow_dispatch` na `main`, no mesmo SHA. O job
  `publicar` passou pelo gate e confirmou o backend `46540223516` e o health
  no mesmo SHA antes do build.
- **Falha:** com Node `24.21.0` e npm `11.19.0`, `npm ci` retornou `EUSAGE`.
  O npm reportou divergências no `package-lock.json` para `@emnapi/core`
  e `@emnapi/runtime` (`2.0.0-alpha.6` e `1.11.3`), além de entradas
  esperadas de `@emnapi/wasi-threads@1.2.3`, `@emnapi/core@2.0.0-alpha.6`
  e `@emnapi/runtime@2.0.0-alpha.6`. A execução terminou em `failure` às
  `2026-12-01T00:51:58Z`; build e inspeção do bundle não chegaram a rodar
  e o step de upload foi pulado.
- **Destino:** `locadora-web-f7`, SKU Free. O ambiente de produção `default`
  continuou `WaitingForDeployment`. A
  [URL pública](https://yellow-ground-054423910.3.azurestaticapps.net/)
  respondeu HTTP 200 com HTML sem `app-root`. Sem aplicação publicada,
  não há evidência de assets, abertura direta/recarga de rotas, chamada
  HTTPS direta à API ou ausência de localhost e segredos no bundle servido.
- **Encerramento:** a solicitante restaurou o gate; o GitHub confirmou
  `F7_PUBLICACAO_LIBERADA=false`, atualizado às `2026-12-01T00:52:46Z`, e a
  `main` permaneceu no SHA do backend. 5.5 segue aberta. Uma correção
  integrada que mude o SHA da `main` exige backend publicado no novo SHA
  antes de outro dispatch frontend, com autorizações próprias.

### Correção local do lockfile

Os arquivos do SHA do run reproduziram o `EUSAGE` no npm `11.19.0` com
`legacy-peer-deps=false`. A validação passou com `legacy-peer-deps=true`,
opção da configuração pessoal local que não faz parte do workflow.
A correção estabiliza a resolução padrão no lockfile: reposiciona as
versões já presentes de `@emnapi/*` sem mudar o `package.json`.

Em cópia limpa, com Node `24.21.0`, npm `11.19.0` e configuração de usuário
desativada, `npm ci --offline` instalou 284 pacotes pelo cache. O build de
produção e `node scripts/verificar-bundle.mjs` passaram com a origem HTTPS
da API configurada. O inspetor verificou 34 arquivos, origem, fallback e
ausência de padrões privados conhecidos. A evidência é de bundle local;
o SWA não recebeu o pacote neste recorte.

## Nova tentativa após o PR #14 — build aprovado, SWA rejeitou a configuração

- O [PR #14](https://github.com/nataliavieirab/locadora-de-veiculos/pull/14)
  foi integrado às `2026-12-01T01:08:57Z`. A `main` passou para
  `c327d8a3f1939ad561ebf8f614336f7ef18bb885`. O diff desde o backend
  anterior contém o lockfile do frontend e registros, sem alterações
  no backend ou nos workflows.
- **Backend compatível:** a solicitante autorizou via `question` e
  disparou [Backend manual `46551436369`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46551436369)
  na `main` no novo SHA, tentativa 1, `success` às `01:16:54Z`.
  Pacote Release `win-x64`, 58 arquivos, SHA256 do `api.zip`
  `eec0d982cb3602fbb311b29c398b3fce67ba0ef077861f3b9943fc4ec5ac9018`;
  `api.zip: OK` e digest de artefato coincidente no upload/download.
  Na abertura SQL houve dois timeouts `-2`, seguidos das esperas de
  15 e 30 s e de abertura bem-sucedida. Migrations, grants/login contido,
  cleanup e conferência de App Settings passaram. Em leitura, OneDeploy
  `703e53f621c74f88a123e3aecb4f35bc` ativo (`status=4`), `/health` HTTP 200,
  uma regra SQL restante, nenhuma do run e nenhuma regra geral Azure.
  A solicitante restaurou o gate; o GitHub confirmou `false` às `01:18:12Z`
  com `main` no SHA do backend.
- **Frontend:** com autorização separada via `question`, a solicitante
  disparou [Frontend manual `46552454837`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46552454837),
  tentativa 1, `workflow_dispatch` na `main` no mesmo SHA. A guarda validou
  o run `46551436369`. `npm ci`, build e inspeção dos 34 arquivos do bundle
  passaram no runner do GitHub.
- **Bloqueio no upload:** a action encontrou o diretório compilado,
  pulou o Oryx e recusou `staticwebapp.config.json`: `navigationFallback.exclude`
  contém `/*.*`, com dois curingas onde o validador aceita no máximo um.
  Também houve aviso para `skip_api_build` e `production_branch`: os dois
  inputs não estão no manifesto da action resolvida pelo run
  (`1a947af9992250f3bc2e68ad0754c0b0c11566c9`). O aviso é distinto da falha
  que encerrou o run às `01:20:44Z`. SWA Free `locadora-web-f7` permaneceu
  `WaitingForDeployment`; sem SPA distribuída para verificar assets, rotas,
  chamadas HTTPS e conteúdo do bundle público.
- **Encerramento:** a solicitante fechou o gate após a tentativa.
  GitHub confirmou `F7_PUBLICACAO_LIBERADA=false` às `01:22:05Z` e
  `main` ainda em `c327d8a3f1939ad561ebf8f614336f7ef18bb885`. 5.5 continua
  aberta. A [documentação do SWA](https://learn.microsoft.com/en-us/azure/static-web-apps/configuration#fallback-routes)
  descreve exclusões por pasta e extensão com um único curinga.

### Correção local do fallback

O `staticwebapp.config.json` usa exclusões por pasta e por extensão com
um único curinga, incluindo os assets da raiz do build. O verificador
confere a sintaxe, a cobertura dos arquivos gerados e se rotas da SPA
permanecem elegíveis ao fallback. O workflow mantém a guarda da `main`,
`skip_app_build=true` e `api_location` vazio, removendo os dois inputs
que o manifesto da action usada no run não declarava.

O build de produção e a inspeção dos 34 arquivos passaram em cópia
temporária. O inspetor recusou a configuração antiga `/*.*`, um bundle
sem exclusão para JavaScript e uma configuração que excluía `/entrar`.
Os 15 testes dirigidos de publicação também passaram. A resposta
real do fallback e o deploy de produção continuam pendentes.

## Estado do levantamento em 30/11/2026

- Change: `fase-7-homologacao-publicacao`; somente bloco 5 (5.1–5.6).
- Branch de evidências: `feat/fase-7-publicacao`, criada da `main` atualizada,
  SHA `bd94fdc8d2cd50898c422db5fe30ca4c66ecdb14`.
- PR #8 confirmado como MERGED em `2026-11-30T17:55:34Z`; branch anterior
  preservada. Working tree inicialmente limpo.
- Modelo `openai/gpt-6.1-sol`; variante não exposta, sem troca.
- Preflight aprovado sem avisos; snapshot oficial do bloco 5 gerado.
- Progresso após consolidar o levantamento: **25/36**, somente **5.1**
  acrescentada às concluídas. 5.2–5.6 permanecem abertas.
- Autorização via `question` para consultas somente leitura Azure/R2/GitHub.
  Solicitante restringiu explicitamente Azure a consulta/diagnóstico e assumiu
  criação de recursos/escolha de planos. Nenhuma alteração de recursos, planos,
  credenciais, RBAC, deploy ou Actions autorizada/executada.

## Acesso local

CLI Azure 2.93.0 instalada pela solicitante via apt do repositório oficial Microsoft
após remover Beekeeper/repositório que bloqueava o apt. Instalação conferida por
`az version`. Login por dispositivo recusado por Security Defaults; não houve
relaxamento de política. Solicitante fez login pelo navegador; consultas locais
confirmam uma assinatura padrão habilitada. Valores de tokens/credenciais não
foram lidos nem incluídos neste documento.

## Consultas reais da assinatura

Somente plano de controle, sem abrir sessão SQL, ler App Settings, buscar chaves
ou acordar deliberadamente o banco. Inventário existente pertence ao Notekeeper,
não à Locadora; não autoriza reutilização nem modificação.

- `az account show` / `az account list`: uma assinatura acessível, Enabled.
  `subscriptionPolicies` retornou null; não foi possível inferir teto financeiro
  ou modalidade contratual a partir desse campo.
- `az resource list`: plano/site Windows, identidade atribuída pelo usuário,
  servidor SQL/banco e Static Web App do outro projeto. Nenhum recurso da
  Locadora identificado nesse inventário.
- `az appservice plan list`: plano existente F1/Free Windows em Canada East.
- `az webapp list-runtimes --os windows`: catálogo inclui `dotnet:10`, LTS ativo.
  Catálogo não comprova execução do futuro worker.
- `az appservice list-locations --sku F1`: inclui Canada Central, Canada East
  e Brazil South, entre outras regiões. Consulta indica catálogo, não reserva
  de capacidade nem sucesso garantido de criação.
- Primeira tentativa de list-locations usou `--linux-workers-enabled false`,
  recusado pelo parser, sem chamada de criação; corrigido após leitura do help,
  omitindo a flag Linux para consultar Windows.
- `az webapp config show` com projeção restrita no site existente: .NET v10.0,
  Always On false, `use32BitWorkerProcess=true`. Esse site é 32 bits e não prova
  x64; não foi alterado. A Locadora ainda precisará de worker 64 bits e prova real.
- `az staticwebapp list`: uma SWA Free existente em East US 2.
- `az provider show`: Microsoft.Web e Microsoft.Sql registrados; catálogo SWA:
  Central US, East US 2, West US 2, West Europe e East Asia.
- `az sql db list` no servidor existente: banco de usuário em Canada Central,
  GeneralPurpose/GP_S_Gen5_2, 2 vCores, mínimo 0,5, 32 GiB,
  `useFreeLimit=true`, `freeLimitExhaustionBehavior=AutoPause`, estado Paused,
  `autoPauseDelay=60`. Banco master é de sistema e não conta como banco de
  aplicação gratuito. Não foi consultado conteúdo do banco.
- `az sql db list-editions --location canadacentral --available --edition
  GeneralPurpose --vcores 2`: serverless GP_S_Gen5_2 disponível, AutoPause
  como comportamento gratuito padrão. Não é confirmação de cota restante
  específica nem autorização para criar um banco.

## Viabilidade e orientações preliminares

### API

Criar futuramente Web App de código Windows, .NET 10 LTS e plano F1/Free,
com worker 64 bits explícito. A documentação Microsoft confirma x64 no F1;
não é necessário plano pago apenas por x64. Sem Always On/SLA; preservar
cotas F1 e não adicionar Application Insights, Log Analytics, Storage,
rede privada ou outros serviços cobrados por conveniência.

Canada Central é candidata para aproximar API/banco, mas região/nome/plano
devem ser escolhidos e conferidos pela solicitante no portal. Se F1 ou x64
não estiverem disponíveis, parar; não escolher substituto pago.

### Banco

Criar banco novo pela oferta gratuita, General Purpose serverless, até
32 GB de dados, `useFreeLimit=true` e comportamento de esgotamento AutoPause,
nunca BillOverUsage. Não usar o banco do Notekeeper nem dados locais.

A documentação atual concede até dez bancos gratuitos por assinatura,
cada qual com 100.000 vCore-segundos/mês, 32 GB de dados e 32 GB de backup.
Informa também que, pela configuração avançada, a região do primeiro banco
gratuito se aplica aos demais da assinatura. Como o banco gratuito observado
está em Canada Central, planejar/verificar essa região para o novo banco,
sem prometer elegibilidade final antes da revisão da criação no portal.

Não confundir pausa por inatividade com AutoPause ao esgotar a franquia:
o segundo pode manter o banco indisponível até o próximo mês. A documentação
atual fala em 15 minutos fixos de inatividade, enquanto o recurso existente
retornou `autoPauseDelay=60`; registrar a divergência, sem ajustar recurso
alheio nem presumir comportamento observado por consulta de metadados.

### Frontend

Static Web Apps Free, somente arquivos estáticos, sem API vinculada,
proxy, integração automática de deploy ou previews de PR. A criação via
portal deve evitar gerar workflow de deploy automático. Catálogo de regiões
registrado acima; escolha final da solicitante. Limites documentais:
dez apps por assinatura, 250 MB por ambiente, 500 MB agregados por app,
15.000 arquivos e 100 GB/mês de banda incluída; sem SLA. Consumo atual da
franquia de banda não foi consultado.

### R2 e GitHub

R2: documentação pública confere franquia Standard de 10 GB-mês,
1 milhão de operações classe A e 10 milhões classe B/mês; egress R2 gratuito.
Excedentes são cobrados e Infrequent Access não tem essa franquia. Não é
garantia de custo zero. O navegador da ferramenta retornou 403, sem tentativa
de contornar desafio. A solicitante forneceu via `question` levantamento
manual somente leitura, posteriormente complementado na visão agregada:

- Único bucket listado: `locadora-veiculos-dev`, criado em 24/11/2026,
  Western North America (WNAM), Standard.
- r2.dev desativado, nenhum Custom Domain, CORS ausente, sem Bucket Lock.
- Somente Default Multipart Abort Rule para uploads incompletos; prazo não
  confirmado. Nenhuma expiração de objetos concluídos visível.
- Basin Catalog, Data Access Logs, Local Uploads e On Demand Migration
  desativados; Event Notifications exigiria Workers Paid Plan, não contratado.
- Overview agregado, 24/11/2026–24/12/2026: oito objetos, 1,24 MB, 113 operações
  A, 87 B, US$ 0,00 faturável. Primeira leitura anterior: 106 A/79 B.
- Billing → Billable usage: 105 A de 1 milhão, 77 B de 10 milhões,
  0 GB-months exibidos de 10 GB-months; zero unidades faturáveis e US$ 0,00.
  Período do Billing não visível. O zero exibido de GB-months não significa
  ausência de objetos; Overview confirma armazenamento real.
- Contadores Overview/Billing divergem; causa não confirmada. Não presumir
  igualdade de período nem consumo definitivo. Evidência manual atribuída
  à solicitante, não inspeção direta do agente.

O consumo exibido cabe na franquia atual; não há garantia de custo zero
futuro. Preservar privacidade/retenção e todos os objetos preexistentes.

GitHub: repositório público, main como padrão, dois workflows manuais ativos;
listagens de nomes de variables/secrets não retornaram entradas. Nenhum valor
de segredo foi consultado. Runners padrão de repositórios públicos têm compute
gratuito segundo a documentação; isso não prova franquia de armazenamento
ou orçamento real da conta. Nenhum dispatch executado.

## Correção de workflow — 30/11/2026

- O workflow backend na `main` estava inválido para o GitHub: `runner.temp` no
  `env` do job `publicar`, contexto não permitido em `jobs.<job_id>.env`.
  O run de push `46478678568` falhou em 0s com "workflow file issue".
- Correção local: o diário do firewall foi movido para os steps `firewall` e
  `cleanup`, onde `runner` é válido; teste de regressão acrescentado. Commit
  `36aa484`; PR #9 Ready for review, sem merge.
- Verificações: `test_publicacao_bloco4.py` **15/15**; scanner aprovado
  (`.tmp/verificacao/20261130-135213-101209`); `git diff --check` aprovado.
  Sem `actionlint` ou dispatch; a ausência de novo run de falha após o push é
  compatibilidade observada com o parser, não execução do workflow.
- Isso não conclui 5.2–5.6: recursos, OIDC/RBAC, secrets/variables, dispatch,
  deploy e smoke continuam pendentes.

## Pendências e limites

5.1 concluída como levantamento da oferta/condições, com Azure consultado
diretamente e R2 conferido manualmente pela solicitante. Viabilidade inicial,
não reserva de capacidade, autorização de criação ou garantia de ausência
de cobrança. Parar se o portal não oferecer SKU gratuito, x64/.NET10,
SQL gratuito/AutoPause ou se uso/condições não couberem nas franquias;
nunca selecionar alternativa paga. Conferir novamente antes de operar.
Nomes/regiões finais ainda precisam da escolha/revisão da solicitante em 5.2.
Nenhum recurso criado,
nenhum worker Locadora x64 comprovado, nenhuma permissão SQL/OIDC ou foto real
verificada. 5.2–5.6 não executadas; bloco 6 não iniciado. Não houve commit,
push, PR, merge, Sync ou Archive nesta sessão.

Preflight repetido após mudança do ambiente (instalação CLI) detectou SQL local
exited/porta 1433 fechada e um aviso do working tree. Não iniciado serviço nem
investigado Docker por tentativa/erro. Nenhuma implementação adicional foi
iniciada após essa falha; apenas consolidação documental do levantamento já
executado. Retomada do Apply depende de preflight aprovado; `--subir` exige
autorização própria. Falha local não invalida respostas remotas já obtidas
nem prova falha do Azure SQL.

Dispatches futuros exclusivamente na main, com o mesmo SHA exato entre backend
e frontend. O SHA acima é a base preparada, não evidência de versão publicada;
conferir novamente a main antes dos dispatches autorizados.

## Fontes documentais consultadas

- Microsoft Learn, App Service — Plan and manage costs:
  https://learn.microsoft.com/en-us/azure/app-service/overview-manage-costs
- Microsoft Learn, Azure SQL Database free tier:
  https://learn.microsoft.com/en-us/azure/azure-sql/database/free-tier
- Microsoft Learn, Static Web Apps quotas/plans, via Context7:
  https://learn.microsoft.com/en-us/azure/static-web-apps/quotas
  e https://learn.microsoft.com/en-us/azure/static-web-apps/plans
- Cloudflare R2 pricing:
  https://developers.cloudflare.com/r2/pricing/
- GitHub Actions billing:
  https://docs.github.com/en/billing/concepts/product-billing/github-actions

Documentação/catálogos não substituem prova no recurso criado, homologação,
aceite humano nem autorização operacional.
