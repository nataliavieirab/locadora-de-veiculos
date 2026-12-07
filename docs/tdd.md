# TDD — Sistema Web para Gestão de Locadoras de Veículos

## DT-39 — Encerramento reduzido da entrega F7 para TCC — 01/12/2026

**Aprovado via `question`:** preservar implementação, deploy e evidências e
encerrar a change com homologação parcial. Base publicada documentada
`9b66751e2bd759eab3ab22143721fcb5b0540420`; runs backend `46553970661` e
frontend `46554622117`; smoke 5.6 com JPEG/PNG saneados e acesso privado.
São evidências anteriores, não novas execuções desta revisão.

Rastreabilidade: F7-PU-06/08; F7-05; J-01–05 e CA-01–12. Retirados do gate
da change os ensaios adicionais de teclado/auditoria e listagem publicados,
negativos/limites publicados de fotos e recuperação/retenção/expurgo reais R2.
Não removidos do produto os requisitos correspondentes nem a política de
30 dias, privacidade, histórico ou atomicidade. 6.3 e as provas publicadas/
locais existentes são preservadas; 6.5/6.6 passam a consolidação e aceite
documentais restritos. F7-05 integral permanece **não comprovado**.

Riscos: cobertura publicada incompleta; provas de retenção com relógio
controlado são locais, não expurgo R2; isolamento do harness permanece patch
local não integrado/publicado. Mantêm-se as limitações do codec in-process
e os gates operacionais/segurança do PRD. Os cinco objetos antigos, dados,
banco e recursos não são alterados. Nenhum novo teste, build ou acesso remoto.

Sync/Archive locais autorizados após validação documental. Encerrar a change
não certifica v1 pronta para uso real, homologação integral ou integração por PR.
A consolidação final em `app/docs/validacao-fase-7-bloco-6.md` e a retomada
prevalecem sobre os estados históricos de planejamento/execução abaixo.

**Fechamento local:** checklist revisado 33/33 e change arquivada em
`openspec/changes/archive/2026-12-01-fase-7-homologacao-publicacao/`.
Contratos atuais em `openspec/specs/operacao/publicacao/spec.md` e
`openspec/specs/frota/fotos-privadas/spec.md`; links para a change ativa
nos registros anteriores são referências históricas ao planejamento.

**Status:** Base de design técnico da v1

**Data:** 19/11/2026 (reorganização documental; versão anterior de 09/11/2026)

**Revisão documental:** 19/11/2026. O documento passa a seguir nove seções e adota, como alvo de design, as decisões de sessão, publicação, testes, Compose, segredos e workflow registradas abaixo. Não houve implementação.

**Contexto documental:** este TDD é a base de design da v1 e descreve o estado do repositório na `main`. Não registra código existente, versões instaladas, recursos provisionados nem testes executados. A branch `docs/tdd-locacao-veiculos` não existe e não faz parte deste documento. O [docs/prd.md](prd.md) continua sendo a fonte do escopo funcional e não foi modificado. A frase do PRD sobre preparação sem Git permanece naquele arquivo e não é corrigida aqui.

**Escopo:** v1 administrativa do PRD. Documento de design técnico, não plano de desenvolvimento orientado a testes e não descrição de sistema já construído.

**Revisão DT-30 — 25/11/2026:** PRD e desenho técnico de retenção de fotos aprovados individualmente via `question`. Implementação/verificação local do bloco 6 em §8.14 e na retomada; provas remotas/aceite integral permanecem pendentes. §8.12 e §8.13 preservam o histórico anterior, não comprovam a política nova.

**Atualização de execução — 26/11/2026:** F5 aceita **localmente** via `question`, após consolidação das provas R2 e fechamento reduzido aprovado; Apply **36/36**, F5-01–06 atendidos no recorte documentado em §8.18. As pendências de gates nos registros anteriores são históricas. Não autoriza F6, homologação, publicação ou uso real, nem comprova a v1 integral.

**Revisão DT-32 — 27/11/2026:** a cópia exibida na interface passa a nomear o produto Vértice. Namespaces `Locadora.*`, rotas, contratos, identificadores, nome da solution e pastas `app/` permanecem. A publicação gratuita, chamada de F6 nos registros anteriores a esta data, passa a ser a F7; a F6 é o refinamento visual local, ainda não executado. O schema `prototype-first` já está instalado e selecionado. Esta revisão não autoriza implementação, publicação nem uso real. O checklist da F1 permanece desmarcado.

**Decisor técnico:** solicitante, na revisão que originou este texto. Responsáveis nominais de engenharia, segurança, produto e operação não foram designados. Não houve revisão técnica independente.

**Estado da entrega parcial F7 — 30/11/2026:** planejamento integral posteriormente aprovado e blocos 1–4 implementados/verificados localmente, incluindo 3.2/4.5, com progresso **24/36**. Os registros datados de planejamento abaixo conservam o estado daquela etapa; não descrevem ausência atual de Apply. Evidências e autorizações em `docs/retomada-fase-7-homologacao-publicacao.md` e `app/docs/validacao-fase-7-bloco-*.md`. Publicação, homologação, fotos na aplicação publicada (5.6/6.4) e F7-01–05 continuam pendentes. Nenhum teste Windows é presumido; a preparação do PR não autoriza merge ou operação remota.

**Revisão de alvo F7 — 29/11/2026, planejamento:** por decisão explícita da solicitante, a API será publicada no **Azure App Service Windows, destino `win-x64`**. Linux deixa de ser o alvo de publicação da API; a implementação Linux local da F5 permanece como evidência histórica, não como solução Windows. F1 é o plano pretendido, sujeito à oferta e à compatibilidade na assinatura. A discussão SQL foi encerrada nesta rodada por aprovação via `question` de **usuário SQL contido** (DT-34), sem confundi-lo com OIDC de publicação.

**Revisão delimitada de fotos F7 — 29/11/2026:** a solicitante escolheu **SkiaSharp sozinho in-process na API, sem TurboJPEG, executável filho ou mecanismo adicional de isolamento**, aceitando redução da validação JPEG rigorosa e risco residual de falha nativa/pressão de memória afetar toda a API. A revisão de proposta, TDD, deltas e análises foi confirmada por artefato via `question`. DT-29/31 abaixo e §5.5/7.2 registram o novo alvo; os deltas F5-FT-02/08 estão em `openspec/changes/fase-7-homologacao-publicacao/specs/frota/fotos-privadas/spec.md`, sem Sync das specs principais nesta etapa. A F5 implementada e suas provas históricas não foram alteradas. Não há aprovação integral da Change, implementação, teste Windows/F1, provisionamento ou deploy.

**Amadurecimento F7 — 29/11/2026:** revisão documental anterior aprovada pela solicitante. Nesta rodada, via `question`, confirmou SQL contido; firewall por IPs de saída do app e `/32` temporário do runner; pacote framework-dependent; workflows manuais na main; vaga antecipada e prazo cooperativo de 15 s. DT-34–38 e `design.md`/`tasks.md` da Change registram o planejamento. A existência desses artefatos não comprova implementação nem aprovação final integral, autorização de Apply, merge, provisionamento ou dispatch.

**Fontes:** [docs/prd.md](prd.md), datado de 09/11/2026, status `Validado para TDD`. RF-01 a RF-19, RNF-01 a RNF-07, RN-01 a RN-09, J-01 a J-05 e CA-01 a CA-12 permanecem a referência funcional. As decisões de plataforma desta revisão estão escritas por completo neste arquivo. O domínio da locação não foi substituído pelo de outro produto.

**Condições de execução:** a verificação de versões da seção 2.1, os testes da seção 7, a escolha dos parâmetros de rate limit do registro e a verificação da oferta gratuita ainda precisam ocorrer. Não são decisões em aberto de sessão, topologia ou fase das fotos, nem resultados concluídos. O schema `prototype-first` 1.3.0 já está instalado em `openspec/schemas/prototype-first/` e selecionado em `openspec/config.yaml` desde a F2; a instalação deixou de ser condição pendente. Esta revisão não autoriza implementação, provisionamento, produção nem aprovação automática da SDD.

## 1. Resumo, objetivos e limites

Construir uma SPA administrativa Angular e uma API .NET para operar empresas isoladas, frota, clientes, condutores, preços, contratação e devolução. O desenho prioriza isolamento entre empresas, consistência sob concorrência e demonstrativos históricos verificáveis. A publicação gratuita da seção 6.1 é a arquitetura-alvo da F7 e ainda não foi provisionada.

Todo o escopo obrigatório do PRD integra a v1. Nenhuma fase anterior à F5 é uma v1 pronta. A F5 entrega as fotos obrigatórias dos veículos; não é uma versão futura. Incrementos intermediários não reduzem a v1.

### 1.1 Restrições de desenho

- Angular 22, TypeScript, componentes standalone, zoneless, Signals e Signal Forms. A validação de negócio continua no servidor.
- Tailwind CSS, Lucide e componentes próprios, sem Angular Material.
- .NET 10, solução `.slnx`, Clean Architecture, Entity Framework Core, SQL Server e ASP.NET Core Identity para senha e bloqueio.
- Português, BRL, fuso `America/Sao_Paulo`, conta administrativa única por empresa. Clientes e condutores não têm login.
- Código, testes e configurações da aplicação ficam em `app/`. Documentos, governança e ferramentas do repositório permanecem na raiz. O `compose.yml` da raiz é infraestrutura local, não código da aplicação.
- Desenvolvimento local primeiro: SQL Server Developer só no Compose de infraestrutura; API e Angular no host, em duas origens.
- Fotos privadas do veículo, com a API como proxy e bucket R2 privado, são obrigatórias na v1 e só entram na F5.
- A combinação Angular 22 e .NET 10 é o alvo. Patch, Node e lockfiles não são fixados neste documento.

### 1.2 Limites

Não desenhar funcionários, múltiplas contas ou perfis por empresa, reservas, cancelamento, reabertura, pagamentos, movimentação de caução, emissão fiscal, portal do cliente, manutenção ou integrações documentais e com seguradoras. Recuperação de senha e administração da plataforma continuam fora dos fluxos da v1, conforme a seção 5.2 do PRD. A perda da credencial única permanece risco operacional na seção 9; não é entrega de fase nem funcionalidade acrescentada.

Não existem metas aprovadas de carga, latência, disponibilidade, cobertura percentual, RPO ou RTO. A única retenção numérica aqui aprovada é a mínima de fotos removidas em DT-30; as demais continuam pendentes. Este documento não preenche esses itens com números de outro produto e não afirma conformidade legal, autenticidade de documentos nem prontidão operacional.

## 2. Registro central de decisões

Os identificadores DT-01 a DT-15 mantêm os temas já usados neste TDD e não foram renumerados. O texto é o que passa a valer. DT-16 a DT-21 registram decisões desta revisão que não cabiam no enunciado anterior sem esconder o tema. DT-22 registra a organização modular interna do backend sob `Modulos/`. Nenhuma decisão abaixo descreve componente instalado, recurso Azure criado ou teste executado.

**Origem:** “PRD” é requisito do documento de produto; “entrevista anterior” é decisão já registrada no desenho de 09/11/2026 e mantida; “revisão de 19/11/2026” é a adoção, como alvo, das decisões de plataforma desta reorganização.

| ID | Tema | Decisão e estado | Origem/decisor | Justificativa, alternativas e consequências |
| --- | --- | --- | --- | --- |
| DT-01 | Frontend | **Definida como alvo, sem implementação:** Angular 22, TypeScript, componentes standalone, zoneless, Signals e Signal Forms. A validação de negócio permanece no servidor. | Revisão de 19/11/2026; a entrevista anterior já escolhia Angular 22, standalone, zoneless e Signals | Estado de tela com Signals e entrada com Signal Forms. Não usar Zone.js. Patches e Node ficam para a seção 2.1. |
| DT-02 | UI | **Definida como alvo:** Tailwind CSS, Lucide e componentes próprios acessíveis, sem Angular Material. | Revisão de 19/11/2026; entrevista anterior para Tailwind e componentes próprios | Menos dependência de kit visual. A equipe cobre teclado, foco, contraste, rótulos e erros associados ao campo. Versões exatas na seção 2.1. |
| DT-03 | Backend | **Mantida como alvo:** C# e .NET 10, ASP.NET Core com controllers REST, solução `.slnx` e monólito em Clean Architecture. | Entrevista anterior | Domain e Application independentes de transporte e infraestrutura. Uma unidade de deploy da API. Módulos internos são de locação, não deploys separados. |
| DT-04 | Persistência | **Definida como alvo:** SQL Server, EF Core e migrations versionadas. Local: SQL Server 2022, edição Developer, apenas no Compose. Publicação: Azure SQL na oferta gratuita da DT-16, ainda não criada. | Entrevista anterior, ajustada na revisão de 19/11/2026 | Transações e migrations no mesmo banco. Developer não é licença de publicação. A tag da imagem é fixada na F1. Sem SQLite e sem EF InMemory. |
| DT-05 | Sessão | **Definida como alvo:** Identity para senha e bloqueio. JWT próprio HS256, chave aleatória de 32 bytes por versão, `kid`, acesso de 15 minutos, tolerância de relógio de 30 segundos e rotação de assinatura a cada 90 dias como procedimento, não como job. Sessão SQL absoluta de 8 horas. Refresh opaco somente em memória na SPA e como hash no SQL. | Revisão de 19/11/2026 | A consulta de sessão em cada requisição atende o logout imediato de CA-01. A tolerância de 30 segundos é só do relógio do JWT e não altera a RN-08. Detalhe na seção 6.2. |
| DT-06 | CORS e cliente da sessão | **Definida como alvo:** SPA e API em origens distintas, no host durante o desenvolvimento, sem proxy de mesma origem. CORS pela origem exata, sem `AllowAnyOrigin` e sem `AllowCredentials`. Access token e refresh só em memória. Sem cookie, sem antiforgery, sem `localStorage`, `sessionStorage`, IndexedDB ou sessão entre abas. Recarga exige novo login. Reúso do refresh revoga a família. | Revisão de 19/11/2026 | Duas origens locais exercitam o mesmo tipo de chamada da publicação. CORS não autentica. XSS continua ameaça ao bearer em memória. |
| DT-07 | Multitenancy | **Mantida:** isolamento por `EmpresaId`, filtros de leitura, guarda de escrita e FKs compostas. A claim `empresaId` é resolvida no servidor a partir da conta e da sessão. O identificador enviado pelo cliente não escolhe a empresa. Uma conta administrativa por empresa. Clientes e condutores não autenticam. | Entrevista anterior e PRD | Banco ou schema por empresa teria outro custo operacional e não é o desenho. SQL direto e histórico precisam manter o tenant. |
| DT-08 | Histórico e unicidade | **Mantida** a preservação por snapshots, exclusão lógica e preço de combustível versionado por vigência. **Definida nesta revisão:** CPF de cliente PF, CNPJ de cliente PJ, CPF de condutor e placa são únicos apenas entre registros ativos da mesma empresa. | Entrevista anterior; unicidade ajustada na revisão de 19/11/2026 | A exclusão lógica libera o identificador para um registro novo, que é outra identidade. Contratos, snapshots e demonstrativos continuam ligados ao registro original. O mesmo CPF pode ser cliente e condutor quando o PRD já permite. |
| DT-09 | Tempo e dinheiro | **Mantida:** dinheiro em `decimal`; transporte decimal em strings; instantes em UTC; fuso `America/Sao_Paulo`. O servidor é a autoridade do cálculo, inclusive RN-01 a RN-09. | Entrevista anterior e PRD | Evita ponto flutuante e dia civil como duração. O navegador não fecha valor. |
| DT-10 | Consistência | **Mantida:** transação SQL, bloqueio das escritas da empresa, índice único de um aluguel aberto por veículo, `rowversion`/ETag e idempotência dos comandos de contrato. | Entrevista anterior e RNF-03 | O índice sozinho não protege alterações simultâneas de cadastro. Menor paralelismo por empresa é aceito no início local e não é promessa de capacidade. |
| DT-11 | Fotos na v1 | **Definida:** fotos privadas do veículo são obrigatórias na v1 e implementadas somente na F5. A F2 grava e edita os dados do veículo, sem upload nem gerenciamento de foto. A F5 integra a foto ao cadastro pelo desenho já existente: API como proxy, bucket R2 privado e sem URL pública. Um veículo pode ser gravado sem foto anexada, porque RF-06 e CA-03 o permitem. | PRD; revisão de 19/11/2026 para a fase | Essa permissão de gravar o veículo sem arquivo não torna a funcionalidade opcional nem a empurra para versão futura. Nenhuma fase anterior à F5 é v1 pronta. |
| DT-12 | Limites da imagem | **Mantida:** JPEG e PNG, 5 MiB e 16 megapixels. SkiaSharp decodifica e reencoda sem metadados. No desenvolvimento, o adaptador local de armazenamento usa volume privado. | Entrevista anterior | WebP, 20 megapixels, cinco imagens por registro e cotas de 70% e 80% não fazem parte deste desenho. SQL e armazenamento de objeto não compartilham uma transação. |
| DT-13 | Contratos HTTP | **Mantida:** DTOs, validação explícita, mapeamento manual, OpenAPI, prefixo `/api/v1` e ProblemDetails. Sem MediatR, AutoMapper ou FluentValidation. | Entrevista anterior | Mais código explícito e menos dependências. Invariantes continuam no domínio. |
| DT-14 | Testes | **Definida como alvo, sem execução:** MSTest para unidade e integração, `WebApplicationFactory` e SQL Server real. Vitest e Playwright permanecem. A matriz de UI inclui Signal Forms. | Revisão de 19/11/2026 | Sem SQLite, EF InMemory ou Testcontainers. SQL real verifica locks, índices e `rowversion`. Nenhum teste deste documento está marcado como executado. |
| DT-15 | Observabilidade | **Definida como alvo:** logs estruturados pelo `ILogger` nativo, sem Serilog. Health de processo, sem consulta contínua ao SQL. Auditoria de negócio no SQL, na mesma transação da mudança crítica. CI é mudança própria; não há workflow presumido. | Entrevista anterior, ajustada na revisão de 19/11/2026 | A seção 6.1 proíbe keep-alive artificial diante do AutoPause. Destino de logs, retenção e metas numéricas continuam sem aprovação do PRD. |
| DT-16 | Publicação | **Alvo revisado por decisão explícita da solicitante em 29/11/2026, sem recurso criado:** Angular no Static Web Apps Free; API no App Service **Windows / `win-x64`**, Free F1 pretendido e sujeito a gate, chamada HTTPS direta; Azure SQL gratuito com `useFreeLimit=true` e `freeLimitExhaustionBehavior=AutoPause`, nunca `BillOverUsage`. | Revisão de 19/11/2026; renumeração para F7 em 27/11; decisões F7 confirmadas em 29/11 | Sem BFF, proxy pago ou plano pago automático. Verificar oferta/região, worker x64, nativos e cotas. Se não couber, parar e revisar, sem voltar a Linux automaticamente. SQL contido sem DDL no runtime e separado de migrations (DT-34); rede, pacote e publicação em DT-35–37. Segredos em App Settings. Sem RPO/RTO ou quantidade de cópias inventados. |
| DT-17 | Segredos | **Definida como alvo:** parâmetros não sensíveis em `appsettings`; User Secrets em Development; App Settings na publicação. Arquivo versionado não contém segredo. | Revisão de 19/11/2026 | Sem serviço adicional de cofre como dependência obrigatória da v1. User Secrets não é mecanismo de publicação. |
| DT-18 | Compose e migrations | **Definida como alvo:** `compose.yml` na raiz, somente infraestrutura, com SQL Server Developer, healthcheck e volume nomeado. API e Angular no host. `Database.MigrateAsync()` apenas em Development. Fora de Development, sem migration automática. | Revisão de 19/11/2026 | Não há seed de contas sintéticas de funcionários. O RF-01 exige o registro público da empresa. A conta administrativa local do Developer não é reutilizada fora de Development. |
| DT-19 | Login | **Definida, somente no login:** senha mínima de 8 caracteres, bloqueio de 15 minutos após 5 falhas e 5 requisições por minuto por IP, sem fila. Erro genérico e `429` quando a taxa do login estoura. | Revisão de 19/11/2026 | O registro persiste a senha pelo mesmo Identity e não conclui com senha que essa política rejeita. Bloqueio, janela e taxa por IP do login não são o rate limit do registro. Sem exigência extra de composição de senha. |
| DT-20 | Rate limit do registro | **Obrigatória; parâmetros ainda não escolhidos:** o registro público e não autenticado tem rate limit. Limite, janela, identificação e mecanismo ficam para a SDD da F1. | Revisão de 19/11/2026 e RF-01 | Os números da DT-19 não são copiados para esse endpoint. A F1 não pode sair sem a proteção especificada e verificada. |
| DT-21 | Workflow das fases | **Definida para o trabalho futuro:** cada fase nasce em feature branch. A primeira change, a F1, usa o workflow `spec-driven`: proposal, specs, design e tasks antes do código. A partir da segunda change, a F2, o schema passa a `prototype-first`, no mesmo momento de transição do Gestão de Estacionamento: proposal, specs, protótipo quando houver tela, design e tasks antes do código. Evidência e checklist só depois da verificação. Sync e archive no fechamento. | Revisão de 19/11/2026 | A F1 permaneceu em `spec-driven`. O schema `prototype-first` 1.3.0 está instalado em `openspec/schemas/prototype-first/` desde 22/11/2026 e selecionado em [openspec/config.yaml](../openspec/config.yaml) desde a abertura da F2; a seleção foi conferida na §8.1 e na seção 9. A frase de 19/11/2026, de que o schema ainda não estava instalado e de que aquela revisão não alteraria o arquivo, descreve só aquele momento. |
| DT-22 | Organização modular do backend | **Definida:** em cada projeto de camada e de teste, o código de negócio vive em `Modulos/{módulo}`. Identificadores: `Acesso`, `FrotaPrecos`, `Pessoas`, `Locacoes`, `Fotos` e `Transversal`. Namespace inclui o segmento `Modulos` e acompanha a pasta. Pasta do módulo só existe com implementação real. Host, DbContext, migrations, configuração transversal de host e harness de teste ficam fora de `Modulos/`. | Change de organização modular pós-F1 | Detalhe na seção 3.3. Não altera as quatro camadas nem as dependências de compilação. |}
| DT-23 | Contexto da prévia de edição | **Aprovada para implementação via `question` em 23/11/2026:** `POST /api/v1/alugueis/estimativas` recebe `aluguelId` opcional para edição, exige `If-Match` nesse contexto e usa saída/preços mantidos da revisão autorizada. Sem esse campo, estima nova contratação. | SDD `fase-3-contratacao-calculo`; solicitante escolheu “Aprovar e implementar” nesta execução de Apply | Concretiza RF-15 e DT-08/09 sem calcular a edição com preços atuais incorretos. Sem persistência/ocupação na prévia. Contrato detalhado no design da change. Aprovação não comprova implementação. |
| DT-24 | Seleções da contratação | **Aprovada para implementação via `question` em 23/11/2026:** filtros aditivos `somenteDisponiveis`/`aluguelEmEdicaoId` em veículos e `clienteId` em condutores; autorizar referências e incluir o veículo do próprio contrato em edição. | SDD `fase-3-contratacao-calculo`; solicitante escolheu “Aprovar e implementar” nesta execução de Apply | Concretiza RF-07/10/14/15. Sem parâmetros, preserva contratos cadastrais existentes; seleção considera todas as páginas. Não confere autorização no frontend nem cria nova regra de produto. Aprovação não comprova implementação. |
| DT-25 | Aceite da prévia de devolução | **Aprovada para implementação via `question` em 24/11/2026:** prévia com `If-Match`, versões de revisão/combustível/taxas novas e resumo canônico SHA-256 das entradas/valores; conclusão recalcula dentro do lock e compara o aceite. Replay antes de ETag/estado, inclusive após ocultação. | Apply F4; solicitante escolheu “Aprovar e implementar” | Concretiza RF-13/17/18 e DT-08/09/10 sem cache persistente de prévia nem chave adicional. Hash não autoriza nem substitui recálculo. Schema incremental e contratos em `openspec/changes/fase-4-devolucao-operacao-local/design.md`. Aprovação não comprova implementação. |
| DT-26 | Consulta final e ocultação | **Aprovada para implementação via `question` em 24/11/2026:** campos aditivos de final/ocultação e `incluirOcultos=false` nos GETs, filtro de exclusão separado do tenant, DELETE com ETag apenas de concluído e seletor paginado de referências históricas em `/alugueis/referencias-veiculos`. | Apply F4; solicitante escolheu “Aprovar e implementar” | Concretiza RF-16/19 e CA-10/12 sem apagar histórico, restaurar contrato ou expor frota externa. Mantém `totalConhecido`, acrescenta `totalFinal`; detalhes no design da change. Aprovação não comprova implementação. |
| DT-27 | Interface de devolução | **Aprovada para implementação via `question` em 24/11/2026:** rota lazy `/alugueis/:id/devolucao`, formulário e prévia no shell existente, confirmação/recuperação idempotente com intenção só em memória e diálogo acessível de ocultação. | Apply F4; solicitante escolheu “Aprovar e implementar” | Concretiza J-04/J-05 e RNF-04, reutilizando padrões F3 e sem novo destino no shell. Aprovação não comprova implementação nem paridade dos protótipos. |
| DT-28 | Cadastro e foto em uma ação | **Revisada por pedido explícito e aprovada via `question` em 25/11/2026 (“Aprovar revisão e correção”):** campos do veículo primeiro, seleção/prévia opcional ao final. Salvar veículo cadastra e envia a foto selecionada sem segundo clique; sem foto, cadastra normalmente. POST JSON e PUT multipart permanecem separados, com identidade/ETag confirmados, exclusão mútua, compensação durável e tratamento de incerteza. | Substitui o fluxo de duas ações aprovado em 24/11; revisão corretiva local F5 | RF-06, CA-03 e DT-11. Falha da foto conserva o cadastro confirmado, informa resultado parcial e não anuncia sucesso completo nem repete criação. Edição existente mantém ações próprias/dirty gate e bloqueio por aluguel. Sem transação distribuída, R2 ou gate 8.3 autorizados. Contratos/layout na SDD F5. |
| DT-29 | Processamento e limites da imagem | **Alvo F7 revisado e confirmado via `question` em 29/11/2026:** SkiaSharp in-process na API, uma vaga por processo sem fila, cancelamento cooperativo e descarte de recursos. Manter entrada/saída de 5 MiB, JPEG/PNG estáticos, envelope adicional de 64 KiB e 16 milhões de pixels de DT-12. Sem filho, cgroup, Job Object ou isolamento substituto. | Pedido explícito de simplificação para o TCC; revisão documental aprovada, sem Apply | Retirados teto independente de 256 MiB, encerramento forçado em 10 s e garantia de que falha do codec não atinge a API. Token/timeout de espera não interrompe decode nativo; a vaga só é liberada após término real. DT-38 confirma admissão antecipada e 15 s cooperativos, não novo limite preemptivo. Risco residual aceito de falha nativa, memória e indisponibilidade do host. A versão Linux isolada de 24/25 permanece evidência histórica em §8.10/retomada, não requisito do alvo F7. |
| DT-30 | Retenção e gate R2 | **Revisada e aprovada via `question` em 25/11/2026:** foto removida/substituída fica imediatamente inacessível pela API; objeto privado retido por pelo menos 30 dias desde a remoção lógica, nunca desde a ativação. Após o prazo, exclusão física oportunista com pendência/retries duráveis, protegendo ativos e referências históricas. Nunca ativados são compensáveis sem essa espera, após término seguro do PUT. | Pedido de produto e revisão individual PRD/TDD/SDD confirmada pelo solicitante; substitui o bloqueio conservador de 24/11 sem apagar seu histórico | Desenho em §5.5 e design da change. Sem garantia pontual quando app/SQL suspendem, timer, Functions ou serviço adicional. Autorização remota só para NOVOS objetos sintéticos em `locadora-veiculos-dev`; cinco antigos intocados. Política não vale para contratos, dados pessoais ou auditoria. Aprovação não prova implementação. |
| DT-31 | Validação JPEG | **Alvo F7 revisado e confirmado via `question` em 29/11/2026:** somente SkiaSharp e verificações básicas de formato, assinatura/MIME, tamanho, dimensões e resultado de decodificação, seguidas de reencode sem metadados e com orientação correta. Remover futuramente a dependência/qualificação separada de TurboJPEG e a exigência de warnings fatais. | Pedido explícito; redução de rigor aceita para o TCC, sem alteração de código nesta revisão | Não prometer rejeição de toda corrupção JPEG nem equivalência com validação integral estrita anterior. O caso que motivou TurboJPEG continua evidência da limitação do Skia, não falha a ocultar nem prova de correção futura. DT-31 de 25/11, libjpeg-turbo 3.2.1/hashes/licenças e resultados permanecem no histórico da F5. Os limites de DT-12, orientação e privacidade não mudam. |
| DT-32 | Marca da interface | **Definida para a cópia exibida:** a SPA se apresenta como Vértice na autenticação, na sidebar, no header, nos títulos e nos demais textos de marca. A locadora continua sendo o negócio administrado. | Revisão de 27/11/2026; identidade registrada no PRD na mesma data | Limitada à cópia. Não renomeia namespaces `Locadora.*`, rotas, contratos, identificadores `RF`/`DT`, nome da solution nem pastas `app/`. Não cria papel, perfil nem campo novo de sessão. |
| DT-33 | Paridade visual e leituras mínimas da F6 | **Revisão delimitada confirmada via `question` em 29/11/2026, sem Apply:** os HTMLs aprovados de `fase-6-refino-visual` são a fonte definitiva de apresentação/interação visual; Figma/PNGs/README são origem histórica. Reusar consultas existentes; lacuna concreta de dado necessário ao HTML permite query/projeção simples, campos aditivos de resposta ou endpoint de leitura mínimo sobre dados existentes. | Pedido explícito e reconciliação autorizada; RF-03–09/11–17, RNF-01/02/04/07, CA-01/11 e F6-01–05 | Não altera regras, cálculos, escritas, schema/migrations, entidades, sessão/autorização, infraestrutura ou dependências. Registrar necessidade/contrato/tenant/testes antes do código, preservar compatibilidade, privacidade e histórico. Backend efetivamente alterado exige build/testes de contrato e integração dirigida com SQL real; sem alteração, não criar API ou suíte por antecipação. Não autoriza iniciar Apply. |

**Decisões complementares F7, confirmadas via `question` em 29/11/2026 (planejamento, sem execução):**

- **DT-34 — Acesso SQL:** usuário SQL contido com senha exclusiva de runtime em App Settings e principal separado para migrations. Runtime sem DDL/roles amplas; grants pelas operações reais, incluindo `VIEW DEFINITION` exigido por `GuardaReferenciasFotos`, lock da empresa e retorno EF de auditoria. TLS com certificado validado. Identidade gerenciada foi comparada e preterida pela simplicidade/próxima referência LocaCar, não por suposto custo obrigatório. OIDC de publicação não é o principal SQL. Rotação de senha é manual/coordenada e nenhum segredo entra em comando/log/Git.
  Na publicação F7, a abertura da conexão de manutenção admite até duas novas tentativas para SQL `40613` (indisponibilidade) ou `-2` (timeout), após 15 e 30 s. O limite é compartilhado entre os dois códigos e não se aplica a cancelamento, comandos SQL nem à conexão de runtime.
- **DT-35 — Rede SQL:** endpoint público com allowlist de todos os IPs atuais de saída do App Service e `/32` temporário exclusivo do runner durante migrations; cleanup `always` e verificação de remoção. Sem liberar todos os serviços Azure ou toda a internet como fallback; sem NAT/VNet/Private Endpoint pago. Falha/interrupção do cleanup requer correção operacional visível. Identidade OIDC recebe somente permissões necessárias no app e firewall do servidor alvo, sem Owner da assinatura; IP compartilhado não autentica.
- **DT-36 — Pacote e build:** API Release `win-x64`, framework-dependent, sem apphost/runtime embarcado; preservar `web.config` e nativos SkiaSharp/SqlClient x64, inspecionar presença/arquitetura e comprovar carregamento real na aplicação publicada. **Revisão explicitamente solicitada e confirmada via `question` em 30/11/2026:** não exigir qualificação Windows separada antes do deploy; verificar fotos no smoke 5.6 e na homologação 6.4 antes do aceite F7. Risco aceito de descobrir incompatibilidades somente nessa etapa; nenhum teste Windows foi executado por esta decisão. Restore/publish com RID compatível, lockfiles aplicáveis versionados no Apply; não copiar SDK/patch da Júlia. Node 24.21.0 observado e compatível com Angular 22, pin futuro em `app/`; SPA usa origem pública sem `/api/v1`, build estático e fallback de rota, sem API vinculada paga. Oferta/runtime .NET 10/worker x64 no F1 continuam gates; operações remotas têm autorização própria.
- **DT-37 — Publicação:** workflows backend/frontend somente manuais (`workflow_dispatch`) na main, sem publicar por push, sem previews pagos; OIDC para backend e token SWA fora do pacote. Serializar migrations/deploy, checar pacote antes de SQL, preservar App Settings/JWT e registrar SHA/estado parcial. Nenhum workflow cria infraestrutura. Primeiro provisionamento/configuração, merge e dispatch exigem autorização separada. Gratuidade está sujeita à oferta/franquias reais Azure/R2/GitHub, não é promessa de custo zero ilimitado.
- **DT-38 — Admissão de upload:** após autorização e antes da leitura integral do multipart, adquirir a única vaga compartilhada por processo, sem fila. Prazo cooperativo total de 15 s para leitura+saneamento, iniciado após aquisição e ligado a `RequestAborted`; verificar cancelamento após retorno do codec e antes de preparar/enviar foto. Não liberar vaga antes de término real nem manter slot durante I/O R2. Sem garantia de execução máxima de 15 s, sem kill/limite exclusivo de memória; timeouts de storage existentes preservados.

Detalhes, alternativas e rastreabilidade em `openspec/changes/fase-7-homologacao-publicacao/design.md`; tarefas futuras em `tasks.md`. Nenhuma dessas decisões autoriza operação remota ou implementação nesta sessão.

**Decisões do redesign Vértice — 02/12/2026, após o encerramento de escopo reduzido da F7:**

- **DT-39 — Raiz pública e acesso:** trocar o redirecionamento de `/` por uma página Angular pública; resolver o destino do CTA com o estado de sessão da aba, mantendo o guard no painel. A home não consulta a API para renderizar, não carrega dados protegidos e não muda a recuperação, revogação, o isolamento ou a persistência da sessão. `/entrar`, `/registrar`, rotas, queries e guards administrativos continuam exercendo seus contratos. A alternativa de redirecionar automaticamente contas autenticadas foi descartada na etapa 1 para manter a home visitável. Rastreabilidade: RF-01–03/20, RNF-01/02/04, J-01 e CA-01/11/13.
- **DT-40 — Precedência visual do redesign:** para este trabalho, `vertice-figma-make-prototype.zip` (SHA-256 `0c612389dea64fd4de52ac7c16a5aa0a465711efd15a06822e49977c9eda1d30`) substitui a referência visual prescrita para a F6 por DT-33 nos pontos redesenhados. Adotar marca e favicon do ZIP, DM Sans e Instrument Serif preferencialmente locais, paletas próprias com escuro inicial, alternadores só com ícone, breadcrumb no header global e geometria do shell do ZIP. O Angular preserva os comportamentos: data real, nomes acessíveis, foco, guards, rotas/abas, dados e serviços. Onde não há composição de referência direta, aplicar tokens e primitivos preservando a composição funcional existente. Não se aplica ao redesign a exceção de leituras aditivas da F6: o recorte usa os contratos Angular já disponíveis. Rastreabilidade: DT-02/14/32/33, RNF-04, CA-01–12 e F6-IN-01–10/F6-VG-01–04.
- **DT-41 — Critérios técnicos propostos para revisão da change:** tema compartilhado apenas em memória da SPA; CSS semântico com fallback opaco; verificação de contraste WCAG AA nos critérios afetados, reflow/zoom, teclado, foco, Escape, coordenação de sobreposições e movimento reduzido. Publicação e rollback, quando autorizados, são do frontend estático pelo fluxo existente: não exigem migration ou novos recursos. Os registros e evidências da F6/F7 permanecem históricos; não comprovam o redesign. Rastreabilidade: RNF-04, CA-11/13 e DT-14/37.
- **Complemento DT-41 aprovado — 07/12/2026:** via `question`, a solicitante escolheu corrigir as dicas não hoveráveis e a data do header que podia ficar antiga após meia-noite. A verificação final inclui passagem do ponteiro até as dicas de tema/navegação, Escape e continuidade do foco; atualização local do dia de São Paulo sem navegação, inclusive no retorno à aba, com descarte de listeners/agendamento na destruição. Não altera sessão, cálculos, contratos ou publicação e não representa aceite local do redesign.

### 2.1. Seleção de versões e reprodutibilidade

A combinação-alvo é Angular 22 e .NET 10. Antes de implementar, verificar a disponibilidade e a compatibilidade dessas versões, selecionar os patches e a versão de Node, e registrar SDKs, manifests e lockfiles. A combinação precisa passar por restore, build e testes locais na abertura da implementação. Esta revisão não fixa patch, Node nem lockfile e não copia esses valores de outro repositório, de badge ou de README. Atualizações futuras repetem a verificação. Intervalo de versão e badge não demonstram compatibilidade.

## 3. Arquitetura e organização

```mermaid
flowchart LR
  U[Administrador / navegador] -->|HTTPS / conteúdo estático| E[Azure Static Web Apps Free / Angular]
  U -->|HTTPS / JWT bearer / CORS restrito| A[Azure App Service Windows / win-x64 / F1 sujeito a gate]
  A --> APP[Casos de uso e cálculo da locação]
  A --> DB[(Azure SQL / oferta gratuita / AutoPause)]
  A -->|somente fotos / S3 privado| R2[(Cloudflare R2 privado)]
```

O diagrama é a topologia-alvo da F7, não um inventário de recursos existentes. Nenhum Static Web App, App Service ou Azure SQL foi provisionado. A SPA é carregada do Static Web Apps Free e chama a URL HTTPS da API no App Service. `/api/v1` é caminho da API, não proxy na origem da SPA. O R2 aparece somente no caminho das fotos, a partir da F5; o navegador não o acessa. No desenvolvimento, a API e o Angular rodam no host, em origens distintas, e o SQL Server Developer roda apenas no `compose.yml`.

**Fronteira de confiança (DT-05, DT-06, DT-07, DT-11 e DT-16):** toda operação protegida revalida JWT, sessão, conta e versão no servidor. A claim `empresaId` sai da conta e da sessão, não de cabeçalho, corpo ou query enviados pelo cliente. CORS lista origens exatas e não usa `AllowAnyOrigin` nem `AllowCredentials`. Não há cookie e, por isso, não há antiforgery. API para SQL e API para R2 usam segredo ou identidade somente no servidor.

Dependências de compilação: Application → Domain; Infrastructure → Application e Domain; Api → Application, e Infrastructure apenas na composição. Domain não referencia EF, Identity, HTTP, SDK S3 ou Angular. A Api não contém regra de cálculo.

| Módulo | Responsabilidade | RF e fase |
| --- | --- | --- |
| Acesso | Registro atômico de empresa e conta, login, refresh, consulta de sessão, logout, CORS e tenant | RF-01 a RF-03; F1 |
| Frota e preços | Grupos, planos, dados do veículo, seguros, combustíveis e taxas. Foto fora deste módulo até a F5 | RF-04 a RF-07 e RF-11 a RF-13; F2, foto na F5 |
| Pessoas | PF e PJ, vínculos, condutores, elegibilidade e coerência de CNH | RF-08 a RF-10; F2 |
| Locações | Contrato aberto, edição, estimativa, devolução, cálculo e histórico | RF-14 a RF-19; F3 e F4 |
| Fotos | Proxy privado, metadados, leitura autorizada e compensação, integrados ao veículo | RF-06 e RNF-01; F5 |
| Transversal | Contexto de empresa, auditoria, idempotência, relógio e erros | RNF-01 a RNF-07 |

Um `DbContext` derivado de `IdentityDbContext` reúne identidade e dados do monólito, para o registro da empresa e da conta na mesma transação. A Application depende de portas específicas e de unidade de trabalho. Não usar repositório genérico que esconda lock ou force materialização. O relógio de teste usa `TimeProvider`.

### 3.1 Organização proposta, não criada

```text
compose.yml                      infraestrutura local; ferramenta do repositório, não publicação
app/
  backend/
    Locadora.slnx
    src/Locadora.Domain/
    src/Locadora.Application/
    src/Locadora.Infrastructure/
    src/Locadora.Api/
    tests/Locadora.Domain.Tests/
    tests/Locadora.Application.Tests/
    tests/Locadora.IntegrationTests/
    global.json
    Directory.Packages.props
  frontend/
    src/app/core/                 sessão em memória, HTTP e erros
    src/app/shared/               controles acessíveis e formatação
    src/app/features/             acesso, frota, pessoas, preços e locações
    package.json
    package-lock.json
  e2e/
docs/prd.md
docs/tdd.md
openspec/                        spec-driven na F1; prototype-first 1.3.0 instalado e selecionado desde a F2
.github/                         governança; CI não está presumida
```

Nada dessa árvore de aplicação foi criado por este documento. Migrations pertencem à Infrastructure. O `compose.yml` fica na raiz porque é ferramenta de infraestrutura do repositório; código, testes e configuração da aplicação continuam em `app/`. A porta do SQL é publicada só no loopback.

### 3.2 Frontend

Rotas lazy por funcionalidade, componentes standalone e estado em serviços com Signals e `computed`. Signal Forms fazem a entrada e a validação de tela. RxJS atende HTTP, cancelamento e eventos, com descarte no ciclo de vida. O servidor continua sendo a autoridade das regras de negócio.

Guard de rota melhora a navegação e não substitui a autorização da API. O interceptor anexa `Authorization: Bearer` somente à URL da API configurada, sem `withCredentials`, e nunca envia o token ao R2 ou a um destino arbitrário. Tokens e refresh existem só em memória: sem `localStorage`, `sessionStorage`, IndexedDB ou compartilhamento entre abas. Recarga exige novo login. Não há SSR, service worker nem cache offline de dados pessoais na v1.

Listagens têm estados de carregando, vazio e erro, com filtros e paginação. Formulários exibem resumo e erros por campo, preservam foco e não dependem só de cor. Moeda em BRL e datas no fuso aprovado; o envio usa formato canônico. Estimativa e valor final são visualmente distintos, com quilômetros pendentes e caução separada.

A SPA se apresenta como **Vértice** (DT-32) na autenticação, na sidebar, no header, nos títulos e nos demais textos de marca. A locadora permanece o negócio do administrador. Namespaces `Locadora.*`, rotas, contratos, identificadores, nome da solution e pastas `app/` não mudam por essa identidade.

### 3.3 Organização modular interna do backend

Esta diretriz (DT-22) vale para todas as fases. Em cada projeto de camada (`Locadora.Api`, `Locadora.Application`, `Locadora.Domain`, `Locadora.Infrastructure`) e em cada projeto de teste, o código de uma funcionalidade de negócio fica em `Modulos/{módulo}/...`. O nome do módulo permanece o da tabela desta seção. Diretório e namespace usam PascalCase sem acento e sem espaço: `Acesso`, `FrotaPrecos`, `Pessoas`, `Locacoes`, `Fotos` e `Transversal`. O namespace inclui o segmento `Modulos` e acompanha a pasta — por exemplo, `Locadora.Domain.Modulos.Acesso`.

A pasta do módulo existe na camada ou no projeto de teste somente quando há arquivo daquela funcionalidade. Módulo ainda não implementado não recebe pasta nem arquivo vazio. Subpastas internas (`Registro`, `Sessao` e equivalentes) existem só quando separam responsabilidades reais; não se cria simetria artificial entre camadas. Controllers e contratos HTTP do mesmo caso de uso ficam no mesmo submódulo da Api, sem pasta genérica compartilhada entre módulos distintos. Portas e serviços permanecem específicos do caso de uso. Repositório genérico e abstração que esconda lock, tenant ou transação continuam fora do desenho.

Ficam **fora** de `Modulos/`:

- Api: `Program.cs` e `Host/` (helpers de composição HTTP, como serialização de ProblemDetails e filtros genéricos de resposta).
- Infrastructure: `Dependencias.cs`, `Persistencia/` (`DbContext` único, factory de design, migrations e detecção de falha de armazenamento) e `Seguranca/` (configuração de host: conexão, CORS, chaves, limites).
- Testes de integração: harness (`Suporte/`) e cenários de fundação do host/schema.

Exemplo alinhado ao que a F1 já implementa (sem pastas de módulos futuros):

```text
src/Locadora.Api/
  Program.cs
  Host/
  Modulos/Acesso/{Registro,Sessao}/
src/Locadora.Application/
  Modulos/Acesso/{Registro,Sessao}/
  Modulos/Transversal/
src/Locadora.Domain/
  Modulos/Acesso/
  Modulos/Transversal/
src/Locadora.Infrastructure/
  Dependencias.cs
  Persistencia/
  Seguranca/
  Modulos/Acesso/{Registro,Sessao}/
  Modulos/Transversal/
tests/.../Modulos/Acesso/...
tests/.../Modulos/Transversal/...
```

Quando o namespace de um tipo mapeado pelo EF Core muda, os identificadores CLR no snapshot e no Designer da migration são atualizados na mesma alteração; o SQL, o identificador da migration, tabelas, colunas e índices permanecem. As dependências de compilação permanecem as já definidas nesta seção.

## 4. Modelo de dados, estados e concorrência

### 4.1 Convenções

- IDs opacos, GUID gerados pelo servidor. Não autorizam por si só.
- Tabelas da empresa: `Id`, `EmpresaId`, criação e alteração em UTC, e `rowversion` nas entidades mutáveis. Cadastros excluíveis têm `ExcluidoEmUtc`. Aluguel concluído ocultado recebe essa marca e conserva o contrato.
- A chave alternativa `(EmpresaId, Id)` sustenta FKs compostas nas relações de negócio, inclusive itens, foto e demonstrativo.
- Documentos e placa têm forma normalizada para comparação. Pontuação é apresentação. Strings têm tamanho máximo no schema e no OpenAPI, definido com amostras válidas na SDD. Não truncar em silêncio um dado exigido pelo PRD.
- Preços unitários em `decimal(19,6)`; totais e componentes arredondados em `decimal(19,2)`; litros e capacidade em `decimal(12,3)`; quilômetros, franquia e hodômetros como inteiros não negativos. Validar limite e overflow antes de multiplicar. Não arredondar a entrada em silêncio.
- Instantes em `datetimeoffset` UTC. Validade de CNH em `date`. Nenhuma diária é contada por mudança de data no calendário.

### 4.2 Modelo lógico

| Entidade | Campos e relações relevantes |
| --- | --- |
| Empresa | ID técnico. Não exigir nome empresarial, CNPJ ou dado além do RF-01 |
| Usuario Identity | `EmpresaId` único, username normalizado único na plataforma, e-mail e hash de senha. Uma conta por empresa |
| Sessao / Refresh | Usuário, empresa, versão de acesso, expiração absoluta e revogação. Hash do refresh, família e consumo para detectar reúso |
| Grupo | Nome, planos e veículos |
| Plano | Grupo, modalidade Diário, Controlado ou Livre, diária e parâmetros da modalidade. No máximo uma configuração por modalidade e grupo |
| Veiculo | Campos do RF-06, grupo, combustível, capacidade e referência opcional à foto ativa. A ausência da foto não impede gravar o veículo |
| FotoObjeto | Empresa, veículo, URL estável da API, bucket e chave gerados internamente, MIME, tamanho, hash, estado e instante imutável de remoção lógica; piso de exclusão para legado conforme §5.5. Sem bytes na linha |
| Cliente | Tipo PF ou PJ, dados comuns, endereço e e-mail opcional. Documentos conforme o tipo |
| VinculoCliente | Relação PF–PJ de clientes da mesma empresa, sem conta e sem responsabilidade de funcionário |
| Condutor | Cliente contratante, CPF, CNH, validade e contatos do RF-09. Pessoa física |
| TaxaServico | Nome, preço e modalidade fixa ou diária. O contrato guarda cópia |
| PrecoSeguro | Empresa, tipo Cliente ou Terceiros, e preço diário |
| PrecoCombustivel | Empresa, tipo, preço unitário e início de vigência UTC gerado pelo servidor |
| Aluguel | Estado, cliente, condutor, veículo, plano, saída, previsão, retorno, hodômetros, litros finais, caução e versão |
| ContratoSnapshot | Dados exibíveis do contratante, do condutor, do veículo, do grupo, do plano e dos parâmetros, copiados por versão contratual |
| ItemContratado | Identidade de origem, nome, categoria, modalidade e preço capturado. Origem na contratação, na edição ou na devolução |
| Demonstrativo / Componente | Estimativa ou final, versão da regra, entradas, D, K, franquia, preços, valores brutos, arredondados e total. O final é imutável |
| Auditoria | Empresa, ator, instante, ação, entidade, ID, correlação e campos alterados, sem valores pessoais |
| ComandoIdempotente | Empresa, ator, operação, chave, hash do comando, estado e referência ao resultado persistido |
| TrabalhoObjeto | Compensação ou remoção elegível de objeto, posse/lease, ack durável de término do PUT independente do último erro, tentativas e próximo processamento. Sem URL assinada |

```mermaid
erDiagram
    EMPRESA ||--|| USUARIO : possui
    EMPRESA ||--o{ GRUPO : isola
    GRUPO ||--o{ PLANO : configura
    GRUPO ||--o{ VEICULO : classifica
    EMPRESA ||--o{ CLIENTE : cadastra
    CLIENTE ||--o{ CONDUTOR : vincula
    CLIENTE ||--o{ ALUGUEL : contrata
    CONDUTOR ||--o{ ALUGUEL : conduz
    VEICULO ||--o{ ALUGUEL : participa
    PLANO ||--o{ ALUGUEL : precifica
    VEICULO ||--o{ FOTO_OBJETO : versiona
    ALUGUEL ||--o{ CONTRATO_SNAPSHOT : preserva
    ALUGUEL ||--o{ ITEM_CONTRATADO : contrata
    ALUGUEL ||--o{ DEMONSTRATIVO : demonstra
    DEMONSTRATIVO ||--o{ COMPONENTE : discrimina
```

O diagrama omite tabelas transversais. Cada aluguel guarda um cliente, um condutor, um veículo e um plano. CNH no cliente PF não elimina o condutor nem o vínculo do RF-10. Relação PF–PJ não torna todos os condutores elegíveis: o condutor selecionado precisa estar vinculado ao contratante.

### 4.3 Invariantes e índices

- Username normalizado é único na plataforma. `EmpresaId` é único no usuário. O registro cria empresa e usuário na mesma transação e não deixa empresa órfã se falhar.
- Placa, CPF de cliente PF, CNPJ de cliente PJ e CPF de condutor são únicos entre registros ativos da mesma empresa, por índice filtrado em que `ExcluidoEmUtc` é nulo. A exclusão lógica libera o identificador para um registro novo, que é outra identidade. Contratos, snapshots e demonstrativos permanecem ligados ao ID original, não ao identificador reaproveitado. Conflito entre ativos informa o impedimento e não restaura nem sobrescreve o registro excluído.
- O mesmo CPF pode existir como cliente e como condutor quando o RF-09 já permite, inclusive quando o cliente PF é o próprio condutor. Essa coincidência não afrouxa a unicidade dentro de cada papel.
- `(EmpresaId, GrupoId, Modalidade)` é único entre planos ativos, com índice filtrado por `ExcluidoEmUtc IS NULL`. Atualizar a configuração ativa; não duplicar a modalidade ativa. Após exclusão permitida, uma nova configuração recebe outro GUID, preservando a identidade e o histórico do plano excluído. Revisão expressamente escolhida pelo solicitante via `question` na retomada do Apply F2; não constitui evidência de execução.
- Índice único filtrado `(EmpresaId, VeiculoId)` no estado Em aberto. Um aluguel aberto não pode ser ocultado. A exclusão lógica de veículo não substitui essa regra.
- Índices para `(EmpresaId, Estado, SaidaUtc, Id)`, `(EmpresaId, GrupoId, Id)`, vínculos de cadastro com aluguel aberto e vigência de combustível `(EmpresaId, Tipo, InicioVigenciaUtc)`.
- Constraint de item impede repetir a mesma taxa ou o mesmo seguro pela mesma identidade de origem no aluguel. Taxa já contratada não entra de novo na devolução.
- Checks de valor não negativo, capacidade positiva, campos próprios de cada modalidade, retorno previsto posterior à saída, litros dentro da capacidade contratada e hodômetros válidos. O domínio valida, e o banco reforça o que for expressável.
- FKs de contrato sem cascade físico. A exclusão lógica aplica os bloqueios de RF-04 a RF-11. Plano usado em qualquer aluguel não é excluível.
- Conforme RF-08 e CA-04, cliente com condutor ativo não é excluível, mesmo sem aluguel aberto. Na exclusão permitida, encerrar logicamente seus vínculos PF–PJ sem excluir os outros clientes. Verificar os impedimentos antes de alterar qualquer vínculo; exclusões e auditorias participam da mesma transação protegida pelo lock da empresa (DT-08 e DT-10). Falha ou rejeição não deixa efeito parcial. Essa política foi escolhida e aprovada pelo solicitante durante o Apply da F2; seu registro não comprova implementação.

### 4.4 Histórico e preços

O snapshot não depende de join com o cadastro atual para mostrar o contrato. Na contratação, copiar nomes e documentos necessários, identificação do veículo, capacidade, tipo de combustível, plano e preços. Editar cadastro não reescreve contrato existente. Excluir o cadastro também não reescreve o contrato: o histórico continua no registro original, mesmo que um cadastro novo reuse o documento ou a placa.

Edição de aluguel gera revisão. Itens mantidos conservam o valor. Itens substituídos ou incluídos capturam o preço atual e os dados novos pertinentes. Revisões anteriores continuam auditáveis. Só a revisão corrente conduz a devolução. Aluguel concluído e demonstrativo final não têm rota de edição nem de reabertura.

Preço de combustível é append-only. A configuração acrescenta vigência a partir do relógio do servidor e não altera período passado. Na devolução retroativa, usar o último preço cujo início de vigência seja menor ou igual ao retorno real informado. Se não existir, bloquear cálculo e conclusão. Não aplicar preço posterior em silêncio. Não permitir vigências sobrepostas de forma ambígua. Empate resolve-se pela ordem serial da alteração e pelo identificador da versão.

O demonstrativo final copia o preço e a versão de combustível aplicados, os demais preços, as entradas, os componentes, a regra e os instantes. Ocultar aluguel concluído não apaga essas informações. Consulta histórica inclui ocultos só por opção explícita e autorizada. O filtro de exclusão não desliga o isolamento por empresa.

### 4.5 Transações e concorrência

Na v1, toda mutação de negócio da empresa começa com transação e bloqueio de atualização da linha Empresa, mantido até o commit (`UPDLOCK`/`HOLDLOCK` no SQL Server, só na Infrastructure). Alteração e exclusão de cadastro, preço e confirmação de upload seguem o mesmo protocolo. Ele serializa as escritas da empresa e elimina a corrida entre validar um vínculo e alterá-lo. Consulta pura não adquire esse lock. Leitura que autoriza escrita ocorre dentro da transação protegida.

O índice único continua sendo a defesa final contra duas locações abertas do mesmo veículo. `rowversion` na raiz Aluguel e nas entidades mutáveis detecta tela desatualizada. Alterar item incrementa também a versão da raiz. A transação é curta e não inclui chamada ao R2, processamento de imagem nem interação humana.

Disponibilidade é a inexistência de aluguel Em aberto, não um booleano redundante no veículo. Criar e ocupar são a mesma inserção. Concluir e liberar são a mesma transição confirmada. Troca de veículo em aluguel aberto revalida o novo, libera o anterior e altera os snapshots na mesma transação. A saída original é imutável. Edição não cria reserva nem desloca o início para o futuro.

Alterar cliente PF que também é condutor exige CNH coerente em todos os registros correspondentes: atualização coordenada quando permitida; se o condutor tiver aluguel aberto, rejeitar mudança incompatível. Revalidar documento e vínculo em toda alteração relevante do aluguel. A devolução não revalida vencimento de CNH ocorrido depois da contratação. Atualização genérica não contorna esse serviço.

Falha de constraint vira conflito de negócio, nunca resposta SQL crua. Deadlock ou erro transitório permite retry limitado da transação inteira, com nova leitura e a mesma chave idempotente. Não repetir só o último `SaveChanges`. Conflito de ETag exige recarregar; não há retry automático que sobrescreva a intenção de quem usa. A serialização por empresa é hipótese aceitável para o início local, não promessa de capacidade.

```mermaid
stateDiagram-v2
    state "Em aberto" as EmAberto
    state "Concluído" as Concluido
    [*] --> EmAberto: contratação válida
    EmAberto --> EmAberto: edição válida / nova revisão
    EmAberto --> Concluido: devolução atômica
    Concluido --> Concluido: ocultar da operação
```

Não há cancelamento, retorno a Em aberto nem edição de concluído.

### 4.6 Cálculo da locação e representação temporal

O serviço puro de domínio produz estimativa e valor final. Somente o servidor é autoridade (DT-09). A API transporta decimais em string com ponto, por exemplo `"1000.00"`. Entrada com escala excessiva ou fora do intervalo é rejeitada. A UI formata em português e não converte o cálculo para `number`.

| Regra | Desenho e verificação |
| --- | --- |
| RN-01 | Saída capturada no servidor na criação. `D = máximo(1, teto((retorno UTC − saída UTC) / 24h))`. Exibição no fuso de São Paulo. Duração transcorrida, não dias civis |
| RN-02 | Hodômetros inteiros. `K = final − inicial`. A estimativa informa quilômetros não apurados e não finge `K = 0` como total final |
| RN-03 | Diário: `B` bruto `= D × diária + K × preço/km` |
| RN-04 | Controlado: franquia total `= D × franquia diária`. `B` bruto `= D × diária + máximo(0, K − franquia total) × excedente` |
| RN-05 | Livre: `B` bruto `= D × diária`. Quilômetros são registrados e não são cobrados |
| RN-06 | Um componente para cada taxa e cada seguro. Fixa uma vez; diária por `D`. Taxa incluída no retorno usa o `D` efetivo completo |
| RN-07 | Reposição `= (capacidade contratada − litros finais) × preço do combustível vigente no retorno`. Tanque cheio gera zero. Sem preço vigente, o cálculo e a conclusão ficam bloqueados mesmo quando a reposição seria zero |
| RN-08 | Arredondar `B`. Se o retorno real for posterior ao previsto, multa única `= arredondar(0,10 × B)`. Sem tolerância de atraso e sem incidência sobre adicionais |
| RN-09 | Arredondamento decimal de meio para cima, por `AwayFromZero` nos valores não negativos. Somar componentes já arredondados. Caução `= 1000.00`, separada e sem efeito no custo |

`B` é um componente monetário. Registrar os termos de diária e quilômetro para explicação, somar os brutos e arredondar `B` antes da multa. Não arredondar cada termo intermediário de um modo que mude `B`. Cada taxa, cada seguro, o combustível e a multa são componentes separados, arredondados antes do total. Persistir o bruto com precisão suficiente, sem reduzir em silêncio o valor usado.

A estimativa devolve as parcelas conhecidas e um indicador de incompletude. Diário e Controlado têm quilômetros pendentes. Combustível e eventual atraso não ficam garantidos na contratação. O plano Livre elimina a pendência de quilômetro e não transforma a reposição futura em preço definitivo. A caução nunca compõe subtotal nem total.

Data e hora da API entram em ISO 8601 com offset explícito. O servidor normaliza para UTC e valida a correspondência com o fuso do negócio quando a entrada representar horário local. A UI converte de forma explícita e não depende do fuso do dispositivo. Rejeitar horário local inexistente e exigir desambiguação na transição de fuso. CNH válida até o dia local do retorno previsto é elegível nesse dia. O relógio de teste cobre offsets e transições históricas e não fixa São Paulo como UTC−3 para todas as datas.

## 5. Interfaces, autorização e sequências

### 5.1 Convenções

Os contratos abaixo são desenho. Não são endpoints existentes. A especificação OpenAPI e os testes nascem na SDD e na implementação.

- JSON em `/api/v1`, campos em camelCase, enums com nome estável e IDs em string. Empresa e ator vêm da sessão. Corpo, query e cabeçalho do cliente não escolhem a empresa.
- Listas: `page`, `pageSize`, filtros permitidos e ordenação estável com ID no desempate. Envelope `items`, `page`, `pageSize` e `total`. Padrão técnico inicial de 20 itens, máximo de 100, sujeito a medição e sem ser SLO.
- GET de entidade mutável devolve `ETag` opaco derivado de `rowversion`. PUT, DELETE e devolução exigem `If-Match`. Ausência: 428. Versão diferente: 412.
- ProblemDetails com `status`, `title`, `code`, `traceId` e, quando couber, mapa `errors` por campo. Sem documento completo, senha, stack trace ou SQL.
- 400 formato ou validação; 401 sessão ou token inválido; 403 política de autorização; 404 inexistente ou de outra empresa; 409 vínculo, disponibilidade, estado ou chave idempotente; 413 arquivo excedido; 415 mídia não aceita; 429 taxa do login ou, no registro, o limite que a SDD da F1 definir; 503 dependência indisponível. Criação 201 com `Location`; edição 200; exclusão lógica 204.
- `Idempotency-Key` obrigatória na criação do aluguel e na devolução. Unicidade por empresa, ator e operação. O hash canônico do comando inclui o recurso e não inclui o JWT. A mesma chave com o mesmo comando devolve o resultado original. Outra entrada na mesma chave devolve 409. Guardar referência ao resultado, sem duplicar dado pessoal num cache de resposta.
- Verificar replay idempotente antes do ETag corrente. Só operação nova exige a precondição atual. O registro idempotente e o efeito de negócio usam o mesmo commit. Timeout depois do commit resolve-se repetindo a mesma chave.
- Não há cookie de autenticação e não há endpoint antiforgery. Rotas de negócio aceitam bearer. Login, refresh, consulta de sessão e logout usam o prefixo `/api/v1/session`. O registro público fica ao lado desse prefixo.

Login, conforme DT-19: senha mínima de 8 caracteres; 5 requisições por minuto por IP, sem fila; bloqueio da conta por 15 minutos após 5 falhas. Resposta `429` quando a taxa do login estoura, com correlação e sem revelar se a conta existe. Credencial inválida ou bloqueio usam erro genérico. Considerar o IP só por cadeia de proxy confiável. Login, refresh e logout não são cacheáveis. Senha e token não entram em log.

O registro público tem rate limit obrigatório (DT-20). Os números do login não definem esse limite. A SDD da F1 escolhe limite, janela, identificação e mecanismo antes da implementação correspondente.

### 5.2 Catálogo de contratos

| Rotas | Entradas e saídas principais | Regras |
| --- | --- | --- |
| `POST /api/v1/registro` | username, email e password → empresa e conta criadas | Público, não autentica e não pede dado empresarial além do RF-01. Rate limit obrigatório, com parâmetros da SDD da F1. Username único na plataforma |
| `POST /api/v1/session/login` | username e password → JWT, refresh opaco, expiração e dados mínimos | Erro genérico. Nova sessão absoluta de 8 horas. Aplica a DT-19. Resposta `no-store` |
| `POST /api/v1/session/refresh` | refresh no corpo JSON → novo JWT e refresh rotacionado | O refresh não viaja em cookie nem em URL. Não depende de JWT ainda válido. Reúso revoga a família |
| `GET /api/v1/session` | identidade mínima da conta e da empresa | Bearer, sessão ativa e versão de acesso conferida no SQL |
| `POST /api/v1/session/logout` | bearer e sessão → 204 | Revoga sessão e família no SQL. Repetição segura. Apagar memória no cliente não é a revogação |
| `/grupos`, `/planos`, `/veiculos` e `/{id}` | GET, POST, PUT e DELETE dos campos de RF-04 a RF-06, exceto o binário da foto na F2 | Planos condicionais por modalidade. Filtro `grupoId`. A F2 não recebe upload de foto |
| `/clientes`, `/condutores` e `/{id}` | CRUD lógico com RF-08 e RF-09 | Discriminador PF/PJ, vínculo e CNH coerente. CPF e CNPJ validados localmente. Unicidade só entre ativos |
| `/clientes/{id}/vinculos-pj` | consultar, adicionar e remover vínculos PF–PJ | Somente clientes compatíveis da mesma empresa |
| `/taxas-servicos` e `/{id}` | CRUD lógico com nome, preço e modalidade | Bloqueio de edição e exclusão com aluguel aberto |
| `GET/PUT /configuracoes/seguros/{tipo}` | preço diário por tipo, ou indicação de não configurado | Não criar preço implícito zero. Preço zero explícito é permitido |
| `GET/PUT /configuracoes/combustiveis/{tipo}` | preço e vigência atribuída pelo servidor | PUT acrescenta versão vigente e não edita o passado |
| `GET /alugueis` e `GET /alugueis/{id}` | listagem do RF-16, contrato e demonstrativo | Filtros de estado, veículo, período e inclusão explícita de ocultos |
| `POST /alugueis/estimativas` | dados de contratação, sem saída editável → parcelas conhecidas | Não ocupa veículo. Informa que a criação recalcula |
| `POST /alugueis` | cliente, condutor, veículo, plano, retorno previsto, hodômetro inicial, taxas e seguros → aberto | O servidor captura saída e preços. Exige idempotência |
| `PUT /alugueis/{id}` | campos editáveis da contratação, sem saída, estado ou valor final → revisão atual | Só Em aberto, com ETag. Item mantido preserva preço; item novo usa o preço atual |
| `POST /alugueis/{id}/devolucao/previa` | retorno real, hodômetro final, litros e taxas adicionais → cálculo proposto | Não conclui. Devolve as versões usadas |
| `POST /alugueis/{id}/devolucao` | os mesmos dados e as versões aceitas na prévia → final | ETag e idempotência. Se preço ou configuração mudou, 409 e nova prévia |
| `DELETE /alugueis/{id}` | sem body → ocultação lógica | Só concluído. Não apaga contrato |
| `PUT/GET/DELETE /veiculos/{id}/foto` | multipart no upload, leitura binária e remoção lógica da referência | Somente na F5. Empresa da sessão e bloqueio se houver aluguel aberto. Nunca aceitar URL externa |

Os campos obrigatórios são os do PRD. A API não torna e-mail obrigatório no cliente, não acrescenta dado empresarial e não dispensa o condutor. Validade de CNH, CPF e CNPJ são validações dos dados informados, sem consulta oficial.

Detalhamento implementado dos contratos de preços na F2 (DT-08, DT-10 e DT-14, sem antecipar contrato de aluguel):

- Seguro usa tipo `Cliente` ou `Terceiros`. GET indica `configurado` e retorna `id`/`precoDiario` nulos quando ausente, sem ETag. Primeiro PUT sem versão cria a configuração (201); a partir daí, PUT exige `If-Match` (200, 428 ou 412). Preço é string decimal. Versão apresentada para configuração inexistente é divergente, não autorização para criá-la.
- A tela de seguros salva somente tipos alterados e valida ambos antes de enviar. Os dois recursos são independentes, não uma transação HTTP conjunta: se apenas um for salvo, a interface informa esse resultado e preserva o estado/ETag confirmado, sem anunciar sucesso dos dois.
- Combustível usa tipo `Gasolina`, `Gas`, `Diesel` ou `Alcool`. GET retorna `configurado`, `atual` e `historico` em ordem decrescente de vigência/ordem/ID; ausência mantém `atual` nulo e histórico vazio. PUT recebe somente `precoUnitario`, acrescenta versão (201) e devolve ID, preço e início UTC do servidor, sem ETag mutável. A sequência SQL é interna, não um identificador público. Não há DELETE nem edição de uma vigência.
- A UI mostra BRL e instantes UTC explicitamente. Valores editáveis mantêm até seis casas decimais; formatação BRL não altera o valor enviado ou persistido.

### 5.3 Contratação e devolução

```mermaid
sequenceDiagram
    actor Adm as Administrador
    participant UI as Angular
    participant API as API e casos de uso
    participant DB as SQL Server
    Adm->>UI: Confirmar contratação
    UI->>API: POST aluguel, bearer e Idempotency-Key
    API->>DB: Reconsultar sessão, conta e versão; transação e lock da Empresa
    API->>DB: Replay, vínculos, documentos, preços e disponibilidade
    API->>DB: Inserir aberto, snapshots, estimativa, auditoria e resultado
    DB-->>API: Commit, com o índice único protegendo o veículo
    API-->>UI: 201, ETag e parcelas conhecidas
    Adm->>UI: Informar devolução e aceitar a prévia
    UI->>API: POST devolução, If-Match, chave e versões da prévia
    API->>DB: Sessão, transação, lock, replay, estado e versões
    API->>API: Calcular com preços e entradas validados
    API->>DB: Final imutável, estado Concluído, auditoria e resultado
    DB-->>API: Commit; o veículo deixa de ter aluguel aberto
    API-->>UI: 200 e demonstrativo final
```

Repetir a conclusão com a chave original devolve o resultado persistido. Outra chave em aluguel concluído gera conflito e não cobra de novo. Falha antes do commit não muda a disponibilidade. Comando concorrente de edição ou devolução perde por ETag ou por estado e não reabre o aluguel.

### 5.4 Sessão no Angular

O shell usa rotas, Signals, Signal Forms e guard de sessão. O guard resolve o estado antes de navegar e envia quem não está autenticado ao login. A API e os casos de uso é que autorizam.

O interceptor anexa o bearer só à API configurada. `401` leva à reautenticação definida na seção 6.2, sem renovar por cookie. `403` informa acesso negado e não prova rollback de um comando anterior. O logout revoga no servidor antes de limpar a memória. Se a rede falhar, a interface informa que a revogação remota não foi confirmada.

Tentativa de negócio ainda incerta permanece só em memória, com a mesma chave e o mesmo conteúdo, bloqueio de navegação enquanto a tentativa não se resolver e aviso antes de sair. Recarga ou fechamento do navegador perde esse conteúdo. Não há sessão entre abas. O replay depois de novo login exige o mesmo ator e o mesmo comando.

Formulários inválidos mostram mensagem textual e resumo focado. Campo inválido recebe `aria-invalid` e associação ao resumo. Testes automatizados de mensagem e foco não substituem avaliação manual de teclado e tecnologia assistiva, e não certificam acessibilidade.

### 5.5 Fotos privadas

Esta seção conserva o protocolo de fotos da F5 e registra o **processamento aprovado para a F7**, implementado e verificado localmente no bloco 1; funcionamento Windows/F1 publicado ainda não comprovado. A F2 não envia, não lê e não remove foto. O veículo continua podendo ser gravado sem foto anexada. Bucket R2 sem domínio público. O SDK recebe o endpoint do R2 e a região aceita pelo SDK verificado na abertura da F5. Credencial mínima, limitada ao bucket, fica fora do navegador. O cliente não envia URL para a API buscar, para não abrir SSRF.

Na F5, a criação usa uma única ação de usuário (DT-28): campos antes da foto opcional; Salvar veículo confirma o cadastro e coordena o envio selecionado pelo endpoint separado. Sem arquivo não acessa armazenamento. Falha de upload após cadastro exige resultado parcial explícito, conservando ID/ETag para recuperação sem repetir criação. Incerteza da foto exige reconsulta, não retry automático nem exclusão do veículo. O protocolo abaixo permanece independente da transação cadastral.

1. Autorizar sessão e empresa e validar o ETag do veículo. Limitar arquivo e saída saneada a 5 MiB e o corpo multipart a 5 MiB + 64 KiB, reservando o adicional somente a cabeçalhos/delimitadores, conforme esclarecimento confirmado via `question` em 25/11/2026, opção “Aprovar espaço adicional”; o limite da imagem não aumenta. Validar formato/assinatura/MIME, dimensões positivas e produto largura × altura até 16 milhões de pixels antes de alocar os buffers de pixels. Aceitar só JPEG e PNG estáticos; rejeitar vazio, animação, formato divergente, excesso e corrupção/truncamento detectados pelas verificações básicas ou falha da decodificação. Exigir resultado de decode bem-sucedido, aplicar orientação e reencodar pixels para remover EXIF e outros metadados. Não prometer detecção de toda corrupção JPEG; reencodar não é antivírus.
   **Alvo F7:** realizar o saneamento somente com SkiaSharp dentro da API, sem validação TurboJPEG separada ou parser JPEG integral substituto. Adquirir uma vaga sem fila após autorização e antes da leitura integral do multipart; aplicar 15 s cooperativos para leitura+saneamento (DT-38), checar cancelamento antes de preparar/enviar foto e descartar resultado cancelado. Não liberar a vaga enquanto o decode/encode continuar executando nem mantê-la durante R2/commit. Não há orçamento exclusivo de memória, interrupção forçada ou garantia de conter falha fatal do codec. Memória nativa e CPU concorrem com a API no F1; risco residual aceito, não desempenho validado. Não introduzir watchdog, ajuste de GC, processo filho ou serviço externo para reproduzir o isolamento retirado.
   A versão F5 Linux com filho/cgroup e TurboJPEG foi preservada como histórico, fora dos alvos atuais da API/solution/testes. O bloco 1 substituiu somente processamento, dependências, testes e configurações diretamente afetados. DLL SkiaSharp ausente/incompatível ou falha recuperável impede ativação e produz erro controlado sem expor dados internos; isso não promete sobrevivência do processo diante de falha nativa fatal.
2. Criar registro pendente numa transação curta, com chave aleatória por empresa e upload. Pendência não é foto ativa e não aparece na listagem.
3. Enviar a imagem saneada ao R2 fora da transação. Confirmar o objeto esperado. Retry usa a mesma chave, nunca o nome original nem um documento.
4. Nova transação com o lock da empresa: revalidar veículo, ETag e ausência de aluguel aberto. Ativar a referência só depois que o objeto existir, atualizar a versão do veículo e auditar. Se o veículo foi alugado ou alterado durante o upload, não ativar e agendar compensação.
5. Na substituição, remoção explícita ou exclusão lógica do veículo, tornar a referência anterior inacessível na API e agendar a remoção no mesmo commit. Gravar `RemovidaEmUtc` imutável nesse instante UTC e `ExcluirAposUtc = RemovidaEmUtc + 30×24h`. Ativação não inicia a contagem; ativa nunca é elegível por idade. Não apagar objeto necessário ao histórico. Falha ou reinício deixa pendência identificável.

A compensação e a remoção elegível ficam duráveis no SQL. Cada passagem na inicialização/operação seguinte processa até 10 itens, com contexto explícito de empresa, lock curto, lease de 2 min e I/O com timeout de 30 s fora da transação. Não há laço contínuo, timer, Functions, worker sempre ativo ou health check para manter app/SQL acordados. O prazo gera elegibilidade (`agora >= ExcluirAposUtc`), não garantia de execução pontual no App Service Windows F1/Azure SQL suspensos.

Antes de DELETE, revalidar destino, tipo/estado, prazo, posse e ausência de referência ativa, inclusive em veículo logicamente excluído; dependência histórica detectada ou esquema de referências não reconhecido bloqueia a exclusão. A transição Inativa é irreversível e não admite nova ativação. Revalidar a posse/estado após I/O; concluir apenas com ausência confirmada e, para nunca ativos, término de PUT confirmado. HEAD negativo isolado não resolve PUT incerto/tardio. Repetição do DELETE é idempotente; catálogo e trabalho não são apagados fisicamente.

Falha mantém trabalho pendente, código controlado e tentativas persistidas, sem parada na quinta falha. Backoff exponencial começa em 30 s e satura em 24 h por tentativa; contador não pode causar overflow nem interromper retries. Separar ack de término do PUT do último erro para que um não destrua a evidência do outro. Migration incremental reabre `FalhaFinal` sem zerar tentativas/apagar último erro, recuperando o ack legado apenas dos estados/códigos que efetivamente o comprovam. Resultado incerto continua incerto.

Não editar a migration F5 já aplicada. Na nova migration, inativas legadas sem instante inequívoco conservam `RemovidaEmUtc` nulo; registrar origem legada e piso `ExcluirAposUtc = instante UTC da migration + 30 dias`, sem fingir data real da remoção nem usar ativação. Ativas permanecem sem prazo elegível; novas inativações exigem instante real e piso correspondente, ambos imutáveis. Conservar metadados, tentativas, códigos e contratos; rollback não apaga evidências. Ensaiar upgrade somente em catálogos sintéticos novos, não nos catálogos dos cinco objetos R2 anteriores.

Inspeção estática de 25/11/2026: `VeiculoContratado` em `SnapshotsContrato.cs`, DTOs, demonstrativos e mapeamentos de Locações examinados não guardam foto, bucket, chave ou URL. Mapeamento/migration/snapshot EF relacionam foto a veículo/ator e trabalho, com referência ativa no veículo. Isso não certifica bancos existentes ou consumidores externos. O Apply deve verificar schema/referências reais em SQL e falhar fechado diante de relações históricas não reconhecidas; testes devem comprovar contratos/finais intactos. Uma futura referência histórica exige revisão explícita do protocolo, nunca presumir que ausência atual libera qualquer objeto.

Backup e restauração conjuntos de referências e objetos continuam pendência da seção 9, sem meta numérica. Esta política é exclusiva de fotos de veículos, não uma retenção de contratos, dados pessoais ou auditoria.

A leitura é GET autenticado na API: sessão, `EmpresaId`, streaming do objeto esperado, MIME saneado, `nosniff` e `Cache-Control: private, no-store`. O Angular obtém o blob com o bearer e cria object URL temporária, revogada ao sair da tela ou no logout. `<img src>` direto não envia `Authorization`. Não persistir object URL, URL assinada nem URL pública. A URL gravada é relativa à API. Bucket e chave são metadados internos. Não redirecionar o navegador ao armazenamento.

Se o R2 estiver indisponível, a foto falha ou mostra placeholder acessível. Consulta e locação que não precisam da imagem continuam. Upload fracassado preserva a foto ativa anterior. No local, a porta de armazenamento usa volume privado e o mesmo protocolo; isso não prova o R2. Prova em bucket isolado é critério da F5, sem criar conta nesta revisão.

## 6. Segurança, operação e implantação

| Ameaça | Defesa exigida |
| --- | --- |
| Acesso entre empresas | Tenant obrigatório, FKs compostas, guarda de escrita e foto privada. Testes A/B em leitura, escrita, IDs relacionados, histórico e foto |
| Filtro de exclusão contornado | Consulta histórica tira só o soft-delete e mantém `EmpresaId`. Revisar SQL direto e filtro ignorado |
| Roubo de bearer ou refresh | TLS, memória apenas, sem armazenamento do browser, CSP compatível com Angular e sessão revogável. Reúso do refresh revoga a família |
| Abuso de login | DT-19: senha mínima de 8, bloqueio de 15 minutos após 5 falhas, 5 requisições por minuto por IP, erro genérico e `429` |
| Abuso do registro público | DT-20: rate limit obrigatório. Parâmetros na SDD da F1, diferentes dos números do login enquanto a SDD não os escolher |
| Upload malicioso | 5 MiB, 16 milhões de pixels, formato/MIME/assinatura, decode/reencode de pixels sem executar o arquivo como programa. Alvo F7 in-process com concorrência limitada; sem sandbox de codec, teto independente de memória ou validação JPEG estrita. Falha nativa pode afetar a API, risco aceito em DT-29/31 |
| Dado pessoal em telemetria | Sem corpo de login ou cadastro, `Authorization`, documento completo ou query sensível. Log por ID técnico |
| Histórico alterado ou corrida | Snapshot, final imutável, auditoria transacional, ETag e lock. Testes com conexões independentes |

`EmpresaId` vem da identidade validada e da sessão, não de cabeçalho livre. A guarda de `SaveChanges` rejeita entidade de outra empresa. Filtro de consulta não basta para attach, update ou SQL bruto. Registro e sessão não ganham endpoint administrativo genérico. Segredo de R2 e chave de assinatura não saem para o Angular.

Auditoria crítica vai na mesma transação: empresa, ator, momento, ação, entidade, ID e correlação. Registrar categoria e campo alterados, não documento nem senha. Respostas de `/api` não são cache de dado privado. Falha genérica não expõe stack trace. Logs de `ILogger` trazem `traceId`, rota parametrizada, duração, status, falha de dependência, conflito e retry, sem body e sem token.

Health é de processo. Não há consulta contínua ao SQL para mantê-lo acordado, porque a oferta-alvo usa AutoPause. Indisponibilidade de foto não é indisponibilidade de toda a operação. Não há Serilog nem serviço pago de telemetria como dependência desta v1. Metas numéricas de latência e disponibilidade não estão aprovadas.

### 6.1 Arquitetura de publicação gratuita

Esta seção é o alvo da F7. A F6 visual não provisiona estes recursos. Nenhum recurso foi provisionado ou testado nesta revisão.

- **Frontend:** SPA Angular no Static Web Apps Free, no domínio HTTPS atribuído pelo serviço. Fallback só para a SPA. A URL-base da API é configuração pública, sem segredo.
- **Backend:** monólito no App Service **Windows / `win-x64`**, plano pretendido **Free F1**, chamado diretamente no domínio HTTPS atribuído ao app, em `/api/v1`. A preferência anterior por East US não comprova oferta; verificar região, SKU, worker efetivamente x64, runtime .NET 10, memória e binários nativos do processamento antes de criar/publicar. Se não couber, parar e revisar, sem trocar para Linux nem plano pago automaticamente.
- **Banco:** Azure SQL na oferta gratuita, com `useFreeLimit=true` e `freeLimitExhaustionBehavior=AutoPause`. Nunca `BillOverUsage`. Confirmar elegibilidade na conta. Enquanto a cota pausar o banco, ele fica indisponível. Não usar VM nem camada paga como substituto silencioso.
- **Fotos:** R2 privado no caminho da F5. O App Service acessa o objeto. O navegador não acessa o bucket. Franquia de provedor não é trava automática de cobrança.

O navegador carrega a SPA e chama a API com `Authorization: Bearer`, sem cookie. CORS da aplicação lista as origens exatas, com `OPTIONS` e os métodos e cabeçalhos necessários, entre eles `Authorization`, `Content-Type`, `Idempotency-Key` e `If-Match`. Sem `AllowAnyOrigin`, sem curinga de preview e sem `AllowCredentials`.

Vincular a API ao Static Web Apps para proxy na mesma origem exigiria plano pago. BFF e outro proxy pago também ficam de fora. Se a oferta gratuita não for viável na conta, a publicação para e a decisão é revista.

O App Service no plano F1 compartilha CPU, memória e banda e pode suspender ou reiniciar. O Azure SQL gratuito pode pausar por inatividade ou por esgotamento da cota. Validar JWT consulta o SQL e o processamento de imagem consome recurso. Não criar keep-alive, health check contínuo nem job em laço para manter serviço acordado. A compensação de fotos é durável e retomável, sem worker sempre ativo.

Antes de publicar, revisar o que a oferta realmente inclui: telemetria, log, segredo, rede, migration e transferência. Não acrescentar serviço cobrado como dependência silenciosa. Alerta de orçamento não é teto de cobrança. Esta arquitetura não autoriza compra de domínio, plano pago nem crédito promocional como solução permanente. O PRD não aprova RPO, RTO ou SLO; retenção numérica é exclusivamente a mínima das fotos removidas (DT-30), não dos demais registros.

**Acesso SQL — DT-34 confirmada:** usuário SQL contido runtime com senha exclusiva, sem DDL, separado do principal de migrations; ambos com destino e permissões verificados. `VIEW DEFINITION` é necessário à guarda histórica, sem autorizar escrita de schema. Runtime não recebe credencial administrativa. Rede pública por IP/runner temporário conforme DT-35; sem regra geral de serviços Azure. Identidade OIDC publica/configura, não autentica a API no SQL. Credencial R2 e chaves JWT ficam em App Settings, não na SPA/Git/log; SQL não guarda a chave JWT.

**Ainda por verificar na F7:** disponibilidade Windows F1/região e processo x64, SQL gratuito na assinatura, nativos e permissões/firewall reais. Windows, Skia in-process, SQL contido, pacote framework-dependent, publicação manual e admissão/prazo do upload estão escolhidos, não são decisões do implementador. Se a conta não permitir o plano sem custo, parar e revisar. URL/nome de recurso, inventário de IPs e credenciais são materialização futura. A documentação específica admite Windows F1 x64, mas a tabela geral de limites consultada ainda lista 32-bit; exigir evidência efetiva da assinatura, sem presumir compatibilidade.

### 6.2 JWTs revogáveis e sessão no servidor

Identity valida senha, hash, bloqueio e normalização. A emissão do JWT é contrato próprio. Bearer proprietário do Identity não é este JWT. Usar biblioteca oficial, incluindo `Microsoft.AspNetCore.Authentication.JwtBearer`, na versão compatível verificada na seção 2.1.

Assinatura HS256, acesso de 15 minutos e tolerância de relógio de 30 segundos. Emissor e audiência são fixos por ambiente. Claims mínimas: `sub`, `sid`, `jti`, `iat`, `exp`, versão de acesso e `empresaId`. A claim `empresaId` é preenchida no servidor a partir da conta e da sessão. Não colocar documento, senha ou dado de cliente no token. Aceitar só HS256. Rejeitar `none`, algoritmo alternativo, assinatura, emissor, audiência ou tempo inválidos, e `kid` ausente ou desconhecido. Resolver `kid` só no mapa local autorizado, nunca por URL ou chave enviada pelo cliente. O JWT é assinado, não cifrado.

Cada versão de chave tem 32 bytes de `RandomNumberGenerator`, em Base64 na configuração externa, decodificados para bytes antes de `SymmetricSecurityKey`. Não usar os bytes UTF-8 do texto Base64 como chave, nem senha textual. Uma versão ativa assina tokens novos. Versões anteriores só validam os já emitidos. A rotação de 90 dias é procedimento, não job: preservar a chave anterior até expirar o último JWT dela, mais a tolerância de 30 segundos. Não reutilizar o identificador com outra chave e não gerar chave nova a cada inicialização. Comprometimento retira a chave e revoga as sessões afetadas. Quem tem o segredo pode emitir e validar; a chave não vai para a SPA, não é publicada em JWKS e não é compartilhada só para terceiros validarem.

`SessaoAutenticacao` no SQL guarda ID, usuário, empresa, versão de acesso, criação, expiração absoluta e revogação. Depois de validar o JWT, cada requisição protegida reconsulta sessão, conta e versão, sem cache permissivo. Logout revoga no servidor. Troca de senha ou desativação da conta revoga as sessões daquele usuário junto da auditoria. O JWT deixa de valer na próxima requisição depois do commit, não só quando o relógio expira. Requisição já autorizada não é desfeita. SQL indisponível falha fechado, sem aceitar só a assinatura.

A sessão e a família duram 8 horas a partir do login, sem extensão deslizante. O refresh é opaco, de alta entropia, só em memória no cliente e só como hash no SQL, ligado à sessão, à família, à validade e ao estado de uso. A renovação confere conta, sessão e versão, consome o refresh e emite outro na mesma transação. Cada JWT termina no menor prazo entre 15 minutos e o fim das 8 horas. Reúso de refresh consumido revoga a família. O cliente serializa uma renovação por vez na aba atual. Se a resposta se perder, reautenticar, em vez de repetir o refresh ou o comando de negócio às cegas. Não há sessão entre abas. Recarga exige novo login.

Contratos: `POST /api/v1/session/login`, `POST /api/v1/session/refresh` com o refresh no corpo JSON, `GET /api/v1/session` e `POST /api/v1/session/logout`. Respostas `no-store`. Erros sem enumerar conta, sem refletir token e sem refletir senha. O refresh prova o segredo opaco e a sessão válida; não depende de JWT ainda não expirado. Limitar abuso do refresh sem fila e sem recuperação automática de conta.

CORS não impede cliente que não seja o navegador. A API aplica JWT, sessão e tenant em qualquer origem. Testar assinatura, emissor, audiência, expiração, `kid`, revogação, reúso de refresh, recarga sem sessão, preflight entre as duas origens e SQL indisponível. Repetir a superfície real na F7, antes de tratar a publicação como concluída.

### 6.3 Configuração, Compose e inicialização local

Parâmetros não sensíveis ficam em `appsettings.json` e `appsettings.{Environment}.json`: fuso, moeda, limites de imagem, origens públicas, emissor, audiência e identificador da versão ativa do JWT. Sem senha, sem valor de chave e sem segredo do R2. O nome do ambiente não protege segredo.

Em Development, User Secrets guardam a conexão local, inclusive a conta administrativa do SQL Developer, e os valores `Autenticacao:Jwt:Chaves:<versao>` em Base64. Fora do repositório e fora do pacote. Testes e CI recebem configuração explícita do processo e não carregam User Secrets pessoais. Na publicação, App Settings e variáveis de ambiente sobrescrevem o JSON. A precedência é a do .NET: JSON base, JSON do ambiente, User Secrets só em Development, variáveis de ambiente e então argumentos. Não passar segredo por argumento ou histórico de shell. Hierarquia com `:` na configuração e `__` no ambiente.

Ensaio R2 manual autorizado em 25/11/2026: `app/backend/ensaios/Fotos.R2/` fica fora da solution e da suíte/CI automáticas. Somente a invocação explícita `--executar-dev` carrega as configurações R2 do ID existente de User Secrets no próprio processo, sem exibir valores, publicá-los em ambiente global ou enviá-los em argv. Usa as chaves exatas `Fotos:Provedor` e `Fotos:R2:{Endpoint,Bucket,AccessKey,SecretKey,BucketPrivadoConfirmado}` da composição. Exige bucket `locadora-veiculos-dev`; bloqueia DELETE remoto em duas camadas e conserva SQL/objetos. O modo offline não abre segredos. Isso não altera o carregamento padrão de Testing/CI nem autoriza o host Development a executar compensação física.

Revisão do ensaio aprovada nesta sessão: preservar o modo antigo bloqueado e preparar modo novo explícito, com catálogo SQL novo, allowlist exata de chaves novas e denylist dos cinco objetos anteriores carregada dos manifestos privados sem exibição. Decorador e transporte devem barrar DELETE independentemente fora desse conjunto; manifesto próprio é persistido antes do PUT, sem listagem, administração, redirect ou proxy. Qualificação offline obrigatória antes de qualquer execução remota; relógio controlado de retenção não altera o relógio real da assinatura S3. Preparação de credencial adicional `Object Read only`, somente para esse bucket e em chaves separadas de User Secrets, autorizada; configuração pelo solicitante, nunca pelo chat e sem substituir credenciais da aplicação. GET permitido seguido de PUT negado pelo provedor comprova negação de escrita; 412 condicional comprova falha de escrita distinta, não permissão negada nem outage. Nenhuma dessas provas novas foi executada nesta revisão.

A versão ativa do JWT aponta para uma entrada existente. O valor secreto decodifica para exatamente 32 bytes. Validar o mapa antes de servir. Sem chave padrão, sem geração automática e sem fallback. Testes usam material próprio.

**Compose (DT-18):** `compose.yml` na raiz, criado na F1, só para infraestrutura. SQL Server Developer, rede local, volume nomeado e healthcheck. API, Angular, testes e depurador ficam no host. Não criar, neste desenho, Dockerfile da API ou do frontend, proxy, Redis ou emulador de objeto. Na F5, testes locais usam o volume privado; o contrato real usa bucket R2 isolado. O Compose não publica a aplicação e não equivale ao Azure SQL. Este documento não criou o arquivo, não baixou imagem e não executou container.

A imagem é a oficial do SQL Server 2022 em Linux, edição Developer para desenvolvimento e teste, com tag ou digest fixados na F1 depois de verificar o provider. Não permanecer em `latest`. Suporte documentado em x86-64; se o host não atender, interromper e revisar, sem trocar o banco. Publicar a porta só em `127.0.0.1`. A API no host usa esse endereço, não o nome interno do serviço para atravessar a rede. Volume de desenvolvimento sobrevive a reinício. Não apagar volume para contornar falha de migration. Healthcheck consulta o SQL com timeout finito e sem senha no YAML, no comando ou no log. Container em execução não significa schema aplicado.

O Compose não lê User Secrets. A senha exigida pela imagem entra no processo do Compose sem valor literal no arquivo, em `.env` versionado ou em log. Em Development, a API usa a conta administrativa local a partir de User Secrets para `Database.MigrateAsync()` criar o catálogo ausente e aplicar o schema. Testing e publicação não reutilizam essa credencial.

**Ordem em Development:** validar ambiente, conexão, chaves JWT e origens, sem imprimir segredo; subir o SQL e esperar o healthcheck; iniciar a API no host; executar `Database.MigrateAsync()`; só depois aceitar HTTP. Não há seed de funcionários entre a migration e o tráfego. A primeira empresa nasce no `POST /api/v1/registro`. Falha de conexão, configuração ou migration interrompe a inicialização. Não usar `EnsureCreated` nem migration destrutiva como fallback. Fora de Development, a API não aplica migration. Testing prepara o banco pela fixture, em instância ou catálogo isolado, sem User Secrets pessoais e sem o volume de Development. Publicação aplica migrations em etapa controlada, com credencial de schema, e o runtime segue sem DDL.

O fluxo local ainda não foi executado. Evidência de Compose, healthcheck, persistência e ausência de segredo só entra no checklist da F1 depois da execução.

## 7. Qualidade e verificação

A matriz é plano. Nenhum teste de aplicação foi executado nesta revisão. Resultados só podem ser registrados depois da execução, com data, comandos, ambiente, resultado e limitação. CI não está presumida e não substitui a verificação local.

| Nível | Verificações mínimas |
| --- | --- |
| Unidade — MSTest | RN-01 a RN-09, elegibilidade, preço mantido e preço novo, CNH coerente, estados do aluguel e relógio controlado |
| Aplicação — MSTest | Orquestração, erros, auditoria atômica e compensação de upload com portas controladas |
| Integração — MSTest, `WebApplicationFactory` e SQL Server real | Migrations, Identity, sessão e revogação, constraints, `rowversion`, tenant, lock, replay e rollback. Sem SQLite, EF InMemory ou Testcontainers |
| Contrato HTTP | DTOs, decimais em string, enums, datas com offset, ProblemDetails, paginação, ETag, idempotência, OpenAPI e, na F5, foto |
| UI — Vitest | Signal Forms, Signals, zoneless, acessibilidade dos controles, interceptor restrito à API, ausência de persistência no browser e reautenticação |
| Ponta a ponta — Playwright | J-01 a J-05, duas empresas, logout e reúso, duas origens locais, teclado, foco, erros e demonstrativos. Fotos na F5. Pele visual na F6. Publicação na F7 |
| Armazenamento — F5 | Adapter local e bucket R2 isolado: arquivo inválido, MIME, acesso negado, falha de escrita e leitura, órfão e retomada sem laço de keep-alive |

Critérios de gate ao longo das fases: nenhum segundo aluguel aberto, nenhum acesso entre empresas, demonstrativo final estável, revogação efetiva de JWT e refresh, e foto privada só da empresa da sessão. Não há p95, RPO, RTO ou percentual de cobertura aprovados para declarar sucesso.

### 7.1 Cenários obrigatórios

- Números de CA-07 e CA-08: 24 h = 1 diária; 24 h e 1 min = 2; duração zero = 1. Diário com `B = 500`, Controlado com `B = 300`, Livre com `B = 200`. Total 334 sem atraso e 354 com atraso. `1,005` arredonda para `1,01`. Caução separada. Multa com atraso sem aumento de `D`. Tanque cheio gera reposição zero.
- Duas criações simultâneas, em conexões separadas, para o mesmo veículo: só uma é aceita. Criação contra edição ou exclusão de veículo, condutor ou taxa não deixa estado inválido. Duas devoluções, edição contra conclusão e troca de veículo contra contratação concorrente.
- Timeout depois do commit e retry com a chave original. Mesma chave com corpo diferente. Replay depois de mudança de estado ou ETag. Falha entre contrato, auditoria e resultado: rollback conjunto.
- Copiar access token e refresh, fazer logout e reutilizar: ambos negados. Assinatura, emissor, audiência, expiração, `kid`, rotação e reúso da família. Recarga não restaura sessão. SQL indisponível não autentica.
- Empresas A e B, com IDs conhecidos, filtros históricos, referências aninhadas e, na F5, foto: nenhuma leitura ou escrita cruzada. Logs sem segredo e sem documento completo.
- Mudança de preço ou exclusão de cadastro depois da conclusão não altera o demonstrativo. Combustível retroativo usa a vigência correta. Falta de preço não conclui. Mudança entre prévia e confirmação exige nova prévia. Placa, CPF ou CNPJ de registro excluído podem ser usados num registro novo, que não herda os contratos do registro original.
- CNH expira no dia previsto, antes dele e depois da contratação. Alteração de cliente PF não contorna o bloqueio do condutor. Devolução tardia é permitida apesar de vencimento posterior à contratação.
- Nas fotos: vazio, formato/MIME divergentes, animação, excesso, dimensões inválidas e falha de decodificação detectada; orientação e metadados. No alvo F7 não exigir detecção de toda corrupção JPEG (DT-31). Upload confirmado no armazenamento e falha no SQL. Veículo alugado durante o upload. Retomada de pendência. Objeto pendente ou removido não é exposto. Veículo sem foto continua gravável.
- Na revisão DT-30: relógio controlado imediatamente antes/no limite/depois de 30 dias desde remoção/troca; ativa antiga nunca elegível; inativação/exclusão lógica com agendamento atômico; upgrade conservador; DELETE falho/incerto, mais de cinco falhas, reinício/duas retomadas, lease/PUT tardio e proteção de histórico. No R2, DELETE/HEAD somente de novos objetos autorizados, PUT negado com credencial somente leitura e 412 condicional reais, sem apresentar mock como provedor.
- Hodômetro final menor que o inicial, litros fora da capacidade e retorno anterior à saída são rejeitados. Devolução válida conclui e libera o veículo; repetição não duplica o fechamento; falha não libera o veículo com o aluguel ainda aberto (CA-09).
- Teclado em J-01, J-02, J-03 e J-04, foco depois de erro, rótulo, contraste, zoom e distinção entre estimativa e final. Automação não substitui inspeção manual e não certifica acessibilidade.
- Rate limit do registro, com os parâmetros da SDD da F1, e rate limit do login, com os números da DT-19. Um não é evidência do outro.

Não há, neste documento, meta numérica de desempenho para preencher. Volume, concorrência e latência continuam dependentes de contexto que o PRD não aprovou. Medir só depois de haver ambiente e pergunta de produto, e não copiar número de outro sistema. O lock por empresa e o proxy de imagem são pontos de atenção, não gargalos já medidos.

### 7.2 Revisão delimitada dos testes de fotos para a F7

Plano aprovado documentalmente em 29/11/2026; **nenhum código de teste foi editado ou executado nesta revisão**. Preservar os resultados e falhas históricos da F5; não reinterpretá-los como provas da nova arquitetura.

- **Substituir no Apply futuro:** cenários de `ProcessamentoImagemTests` que exigem filho/cgroup, handshake, ambiente sem credenciais, kill por memória/prazo e limpeza de temporários do supervisor. O requisito correspondente deixou de existir: não os deixar como gate fictício nem reproduzi-los por outro isolamento. Nenhuma remoção de arquivo/teste é executada agora.
- **Adaptar, não apagar a cobertura:** `OcupadoNaoEnfileiraECancelamentoEncerraFilhoELiberaSlot` passa a comprovar ocupado sem fila, cancelamento nas fronteiras cooperativas e liberação somente após término real; não prova encerramento de native call em 10 s. Erros recuperáveis devem preservar a foto anterior e não expor exceções internas.
- **Manter:** formatos/MIME/assinaturas, vazio, animação, dimensões positivas/16 milhões de pixels antes de pixel buffers, entrada/saída de 5 MiB e envelope de 64 KiB, PNG/alpha, orientação EXIF e reencode sem metadados/nome original. Não elevar a saída para 65 MiB nem trocar os limites pelos da LocaCar.
- **Reduzir explicitamente o gate JPEG:** deixar de exigir rejeição por TurboJPEG/STOPONWARNING de todas as amostras que motivaram DT-31. Conservar a amostra conhecida como registro da limitação; caracterizar o resultado no Skia da versão qualificada sem chamar uma aceitação de prova de integridade. Erros de formato, assinatura, dimensões e decode detectados continuam sendo rejeitados; aceitar uma amostra exige saída saneada dentro dos limites.
- **Preservar integralmente:** SQL real, HTTP, ETag, sessão/tenant A/B, anônimo/logout, aluguel aberto, ativação/retirada, auditoria, R2 privado e acesso só pela API, retenção de 30 dias, proteção de ativos/histórico, resultado incerto, compensação e retomada duráveis. Falha do storage continua degradando somente a foto; isso não é garantia de que um crash nativo da API afete só a foto.
- **Verificar no destino publicado — revisão aprovada em 30/11/2026:** preservar inspeção estática de presença/arquitetura dos nativos SkiaSharp Windows x64, build e regressão local. Retirar execução Windows separada como gate anterior ao deploy; comprovar carregamento real com upload/leitura JPEG/PNG saneados no smoke 5.6, e negativos, limites e privacidade na homologação 6.4. Aceito o risco de descobrir incompatibilidades somente após deploy; falha impede aceite F7, sem ser ocultada por health verde. Não provocar ausência de nativos nem crash/OOM na API publicada. Medições observadas não comprovam teto ou disponibilidade universal; testes locais não provam Windows. Adequação de workflows e documentação operacional continua tarefa de implementação 3.2/4.5, não execução desta revisão.

PRD RF-06/19, RNF-01/02/03/05/06/07 e CA-01/03/10/12 permanecem a referência. A redução é das garantias técnicas de integridade JPEG e contenção do codec, explicitamente aceita; não elimina requisitos de privacidade, consistência ou histórico.

## 8. Roadmap de implementação

Sete fases, sem fase zero. Nesta revisão de 27/11/2026, a publicação gratuita deixa de ser a F6 e passa a ser a F7; a F6 é o refinamento visual local. O relato histórico anterior a esta revisão, nas seções 8.1 a 8.19, conserva “F6” como a fase de publicação. Preparar este documento não é fase de produto. Não há prazo nem equipe presumidos. Cada fase futura nasce em feature branch a partir da `main`. A change da F1 segue o workflow `spec-driven`: proposal, specs, design e tasks antes do código. Da F2 em diante, as changes seguem o schema `prototype-first`, no mesmo momento em que o Gestão de Estacionamento o adotou na segunda fase: proposal, specs, protótipo quando houver tela, design e tasks antes do código. Evidência e checklist só depois da verificação. No fechamento, sync e archive. O schema `prototype-first` 1.3.0 já está instalado em `openspec/schemas/prototype-first/` e selecionado em `openspec/config.yaml` desde a F2. Na preparação do PR em 23/11/2026, o solicitante escolheu adiar Sync/Archive. Após a abertura do PR #3, solicitou expressamente o fechamento e o confirmou via `question`: specs sincronizadas em `openspec/specs/cadastros/` e change arquivada em `openspec/changes/archive/2026-11-23-fase-2-cadastros/`, para novo commit na mesma PR, sem autorização de merge.

CI é mudança própria. Não há workflow presumido em nenhuma fase. Nenhum `docs/fases/` é criado aqui.

A tabela usa **☐ não concluído / ☑ concluído**. Todos os itens nascem desmarcados. Atualizar um indicador só depois de concluir o item e executar a verificação. Na evidência, registrar data, comandos, ambiente, resultado e limitação. Se uma regressão invalidar o critério, desmarcar e justificar. A fase só termina com todos os itens e o critério de saída. Nenhum subconjunto anterior à F5 pode ser anunciado como v1 pronta. A F5 não é versão futura. O aceite local da F6 também não anuncia a v1 pronta.

| Fase | Escopo e entregáveis | Dependência / critério de saída | Checklist de conclusão e evidências |
| --- | --- | --- | --- |
| **F1 — Fundação e infraestrutura local** | Solução em `app/`, Compose só de SQL, User Secrets, duas origens, registro da empresa, sessão da seção 6.2, CORS, tenant, rate limit obrigatório do registro com parâmetros definidos na SDD, MSTest e migrations só em Development. RF-01 a RF-03 e CA-01. Sem foto, sem CI e sem Azure. | **Início da implementação.** CA-01 em SQL Server real, inclusive revogação depois do logout, falha fechada e empresas A/B. Nenhuma migration automática fora de Development. O registro não entra sem o rate limit especificado na SDD. | ☐ **F1-01:** camadas, compatibilidade da seção 2.1 e lockfiles.<br>☐ **F1-02:** `compose.yml` de infraestrutura, healthcheck, volume, porta em loopback e separação de teste; API e Angular no host.<br>☐ **F1-03:** User Secrets em Development, arquivos versionados sem segredo e chaves JWT de 32 bytes.<br>☐ **F1-04:** `POST /api/v1/registro` atômico e rate limit com limite, janela, identificação e mecanismo escolhidos na SDD.<br>☐ **F1-05:** login, refresh no corpo, consulta e logout; 15 minutos, 8 horas, memória, sem cookie e sem sessão após recarga.<br>☐ **F1-06:** CORS por origem exata, sem `AllowAnyOrigin` e sem `AllowCredentials`.<br>☐ **F1-07:** `EmpresaId` resolvido no servidor.<br>☐ **F1-08:** MSTest, `WebApplicationFactory` e SQL Server real; `MigrateAsync` só em Development.<br>☐ **F1-09:** CA-01, reúso após logout e SQL indisponível.<br>**Evidências/limitações:** a registrar depois da execução, com data, comandos, ambiente, resultado e limitação. |
| **F2 — Cadastros** | Grupos, três planos, dados do veículo, PF e PJ, condutores, vínculos, taxas, dois seguros (RF-12) e combustíveis por vigência. Jornada J-02. Sem upload nem gerenciamento de foto. Unicidade filtrada aos ativos. | **Depende da F1.** CA-02 a CA-05 no que não exige aluguel. Bloqueio por aluguel aberto prova-se quando o contrato existir. Veículo grava sem foto. | ☑ **F2-01:** grupos e modalidades Diário, Controlado e Livre.<br>☑ **F2-02:** dados do veículo, sem rota de foto.<br>☑ **F2-03:** clientes, vínculos, condutores e CNH coerente.<br>☑ **F2-04:** taxas, seguros e combustível append-only.<br>☑ **F2-05:** placa, CPF e CNPJ únicos só entre ativos; registro novo não herda vínculos do excluído; prova com contratos reais permanece em F3/F4.<br>☑ **F2-06:** listas, erros de campo e Signal Forms dos cadastros.<br>**Evidências/limitações:** gate local aceito pelo solicitante em 23/11/2026, via `question`, com base nas evidências arquivadas e na integração do PR #3; ver consolidação abaixo. Não representa homologação nem uso real. |
| **F3 — Contratação e cálculo** | Cálculo, snapshots, estimativa, criação e edição de Em aberto, disponibilidade e idempotência. Jornada J-03. RN-01 a RN-06 e RN-09 na contratação. | **Depende da F2.** CA-06 e CA-07. Um aluguel aberto por veículo. Preço mantido preservado. Sem devolução final, sem foto e sem publicação. | ☑ **F3-01:** RN-01 a RN-06, caução separada e estimativa incompleta quando couber.<br>☑ **F3-02:** contratação atômica, índice de veículo aberto e idempotência.<br>☑ **F3-03:** edição com preço mantido e preço novo; saída imutável.<br>☑ **F3-04:** snapshots e bloqueio de cadastro com aluguel aberto.<br>☑ **F3-05:** CA-06 e CA-07, inclusive concorrência.<br>**Evidências/limitações:** gate local aceito pelo solicitante via `question` em 24/11/2026, com implementação, regressão e paridade registradas em §8.3 e na change. Não representa integração, homologação nem uso real. |
| **F4 — Devolução e operação local** | Prévia, fechamento, multa, combustível, histórico, ocultação e jornadas locais. RN-01 a RN-09. | **Depende da F3.** CA-08, CA-09 e CA-12 no ambiente local. Final imutável. Sem foto e sem publicação. Esta fase não é a v1 pronta. | ☑ **F4-01:** prévia e devolução atômicas.<br>☑ **F4-02:** multa, combustível vigente e componentes de CA-08.<br>☑ **F4-03:** demonstrativo final imutável e ocultação sem apagar contrato.<br>☑ **F4-04:** CA-09 e CA-12.<br>☑ **F4-05:** J-01 a J-05 por teclado no local, sem foto.<br>**Evidências/limitações:** gate local aceito via `question` em 24/11/2026, opção “Aceitar F4 local”, com ressalva explícita de E2E completo 19/20 e reexecução dirigida 1/1 sem alteração de código, não uma rodada única 20/20. Matriz/resultados em §8.7 e `verificacao-gate-local.md` da change. Sem commits/PR, integração, homologação ou publicação; v1 não concluída. |
| **F5 — Fotos dos veículos** | Funcionalidade obrigatória da v1: armazenamento, envio, acesso, segurança e integração ao cadastro, pelo desenho da seção 5.5. JPEG e PNG, 5 MiB e 16 megapixels. | **Depende do cadastro de veículos da F2, não do cálculo nem da devolução.** CA-03 na parte da foto e o isolamento de foto de CA-01. O veículo ainda pode ser gravado sem arquivo. Sem publicação Azure. | ☑ **F5-01:** proxy da API, bucket privado e volume local, sem URL pública.<br>☑ **F5-02:** limites, reencode sem metadados e processamento limitado.<br>☑ **F5-03:** leitura só da empresa da sessão, integrada ao veículo.<br>☑ **F5-04:** gravar veículo sem foto continua válido.<br>☑ **F5-05:** compensação retomável, sem I/O externo dentro da transação SQL e sem keep-alive.<br>☑ **F5-06:** falha de armazenamento não impede consulta ou locação que não precise da imagem.<br>**Evidências/limitações:** aceite local explícito de 26/11/2026; §8.18 e `app/backend/ensaios/Fotos.R2/FechamentoFase5.md`. Fechamento reduzido aprovado, sem nova integração completa/E2E completo; privacidade pública R2 declarada pelo solicitante, não inspeção independente; runtime de publicação não comprovado. |
| **F6 — Refinamento visual** | Identidade Vértice nas rotas autenticadas: tokens, Manrope auto-hospedada, shell, sidebar, header, breadcrumbs, botões, campos, avisos, tabelas, paginação, vazio, carregamento e drawers, sem biblioteca de UI nova. Autenticação, visão geral e demais superfícies fiéis aos HTMLs aprovados em `openspec/changes/fase-6-refino-visual/prototypes/`, com mensagens, erros e números reais; Figma/PNGs/README são apenas origem histórica (DT-33). Detalhe somente leitura com foto em `/veiculos/:id`; criar/editar e foto opcional permanecem no drawer. Fluxos e regras preservados; consultas mínimas/aditivas de suporte somente por necessidade concreta conforme DT-33. Cada item da sidebar abre página ou aba existente. | **Depende da F5 e termina no ambiente local.** O aceite local marca a fase. Não declara a v1 pronta e não publica. | ☐ **F6-01:** Vértice em todas as rotas autenticadas, com a sidebar do recorte abaixo.<br>☐ **F6-02:** autenticação e visão geral fieis aos protótipos, com mensagens e números reais.<br>☐ **F6-03:** detalhe de veículo com foto; veículo sem foto continua válido; edição segue no drawer.<br>☐ **F6-04:** demais telas no mesmo sistema visual, filtros já suportados visíveis, sem mudança de regra.<br>☐ **F6-05:** jornadas existentes por teclado; testes afetados pelo contrato acessível verdes.<br>**Evidências/limitações:** a registrar depois da execução. Nenhum item está concluído nesta revisão documental. |
| **F7 — Homologação e publicação gratuita** | Arquitetura-alvo da seção 6.1, revisada para Windows / `win-x64`. Homologar na oferta gratuita e publicar sem plano pago. | **Depende da F6 aceita e integrada, e também da F4 e da F5.** F6 integrada pelo PR #7; isso não é homologação F7. Não depende de novas funcionalidades de busca, filtros, detalhes ou reorganização dos fluxos. Oferta verificada antes de criar recurso. CORS, JWT e SQL contido aprovado devem ser exercitados na superfície real. Sem recuperação de conta, SLO inventado ou plano pago. Se a oferta não couber, parar e revisar. | ☐ **F7-01:** confirmar oferta gratuita e compatibilidade, inclusive worker x64; não criar recurso se não couber.<br>☐ **F7-02:** Static Web Apps Free e App Service **Windows / `win-x64`**, F1 pretendido sujeito a gate/região, chamada HTTPS direta, sem BFF/proxy pago.<br>☐ **F7-03:** Azure SQL com `useFreeLimit=true` e AutoPause, nunca `BillOverUsage`; runtime sem migration automática.<br>☐ **F7-04:** validar usuário SQL contido aprovado (DT-34), sem DDL no runtime, principal de migrations separado, App Settings e pacote sem segredo, firewall delimitado (DT-35). Escolha confirmada, critério técnico ainda não executado.<br>☐ **F7-05:** jornadas da v1, inclusive foto, na superfície gratuita, sem recuperação de conta e sem meta numérica inventada.<br>**Evidências/limitações:** design e 36 tarefas disponíveis em `fase-7-homologacao-publicacao` para revisão integral; escolhas confirmadas não autorizam Apply ou operação remota. Não há recurso criado nem critério F7 concluído por esta revisão. |

**Recorte da F6 — 27/11/2026.** A sidebar substitui o hub “Sua empresa”. `/painel` passa a ser a visão geral dentro do shell. Os destinos abrem página ou aba que já existe: Locações → `/alugueis`; Devoluções → a mesma lista com estado `EmAberto`; Histórico → a mesma lista com estado `Concluido`, mantendo ocultação e incluir ocultos; Veículos → `/veiculos`, com detalhe somente leitura em `/veiculos/:id`; Grupos e Planos → `/grupos-planos`, cada um na aba correspondente; Clientes e Condutores → `/clientes`, cada um na aba correspondente; a aba de vínculos permanece na página, sem item próprio; Taxas e serviços → `/precos-servicos`, aba de taxas; Configurações reúne Seguros e Combustíveis nas abas que já existem. A aba ativa e o estado inicial da lista de aluguéis passam pela query da rota, com os valores que as telas já aplicam. O nome do parâmetro fica para a SDD da change. Essa query não cria consulta nova.

Entram na tela os filtros já presentes nos HTMLs aprovados e suportados no recorte. Aluguéis: estado, veículo, intervalo de saída e incluir ocultos. Veículos: grupo, agrupar por grupo e `somenteDisponiveis`, que significa veículo sem aluguel em aberto. `aluguelEmEdicaoId` permanece só na edição de contrato. Condutores: seletor de cliente com o `clienteId` que `GET /condutores` já aceita e que o serviço do frontend já envia; a aba geral hoje não mostra esse controle. Clientes, grupos, taxas, seguros e combustíveis mantêm seus controles aprovados. Priorizar os planos que a tela de grupos já carrega; listagem adicional de planos não é entrega obrigatória e só pode ser considerada se uma lacuna concreta justificar leitura mínima por DT-33, sem criar filtro visual novo.

A visão geral usa só dado real. Três totais: frota, disponíveis (`somenteDisponiveis`) e alugados (`estado=EmAberto`). Barras por grupo usam esses mesmos totais. “Previstos para hoje” são os aluguéis em aberto cujo `retornoPrevistoUtc`, em `America/Sao_Paulo`, cai no dia civil corrente. “Em atraso” são os aluguéis em aberto cujo `retornoPrevistoUtc` já passou nesse fuso. As duas contagens são independentes e consideram todas as páginas necessárias; reusar as leituras existentes é o caminho prioritário. Não há obrigação de endpoint de resumo; leitura adicional mínima somente por necessidade demonstrada em DT-33, sem mudar o significado das contagens. O flag `AtrasoPendente` continua significando multa ainda não apurada. A tabela usa placa, condutor, modalidade, retorno previsto e `totalConhecido`; dados adicionais exigidos pelo HTML aprovado só justificam resposta aditiva na exceção DT-33, não expansão indiscriminada de DTO. Zero, vazio, erro e carregamento ficam visíveis; falha não vira total completo.

**Refinamento do shell aprovado em 28/11/2026 — F6-IN-02/03/09, DT-02/14/32.** Substituir chip isolado e conta no rodapé da sidebar pela identidade no Header floresta fixo: avatar de iniciais derivadas do username, username e rótulo fixo Administrador, com dropdown contendo somente Sair da conta. No mobile, manter avatar no acionador e identificação completa no dropdown. Executar o logout existente, incluindo aviso quando a revogação remota não se confirmar. `GET /api/v1/session` devolve conta e empresa; a v1 tem uma conta administrativa por empresa, e cliente e condutor não entram no sistema. Username confirmado no login fica em memória com o ciclo de vida das credenciais, descartado com a sessão; não criar perfil, foto, papel, endpoint, contrato remoto ou persistência de navegador.

A sidebar compartilhada tem estados desktop de 280 px expandida e 80 px recolhida (padrões a partir de 1280 px e entre 768–1279 px, respectivamente), com escolha manual somente em memória durante a sessão. A largura expandida foi ampliada de 240 para 280 px por aprovação via `question`, dando 40 px extras de respiro entre a marca e o controle na própria Sidebar; trilho, breakpoints e mobile permanecem. Abaixo de 768 px usa drawer modal sobreposto, até 320 px, com backdrop, foco inicial/contido/restituído, fundo inerte e bloqueio de rolagem; fechar por botão, backdrop, Escape e destino, respeitando guards existentes. Configurações expande Seguros/Combustíveis abaixo do item ou em painel lateral no trilho, com contexto por query; tooltips por hover/foco mantêm nomes acessíveis. Coordenar sobreposições com os diálogos de negócio, limpar bloqueios ao cruzar breakpoints, respeitar movimento reduzido e preservar formulários/filtros. Header mantém data atual em America/Sao_Paulo sem consulta adicional. Contratos completos, cenários e evidências exigidas estão na spec F6-IN-09 e na decisão 2 do design de `fase-6-refino-visual`; tarefas 2.1–2.3/2.6 e 6.4 exigem implementação/verificação na aplicação. Protótipos aprovados e propagados não comprovam Apply, testes ou aceite F6.

A pele preserva `id`, papel, nome acessível e ordem de tabulação dos controles já cobertos por teste, salvo adaptações explicitamente aprovadas na change. A rota de interface nova desta fase é somente `/veiculos/:id`. Veículo sem foto continua válido; criar/editar e foto opcional permanecem no drawer. Não entram novas funcionalidades de busca textual, filtro por tipo de cliente, ordenação por coluna, detalhe de cliente, contratação em três passos ou reorganização da devolução. Resumo, enriquecimento de lista ou consulta adicional de planos não são entregas obrigatórias: podem ser considerados somente como suporte mínimo de leitura a informação necessária do HTML aprovado, segundo DT-33, sem alterar negócio ou adicionar controles. Os 12 HTMLs aprovados em `openspec/changes/fase-6-refino-visual/prototypes/` são a fonte definitiva de apresentação/interação visual; PNGs, Figma e README de `docs/referencias-visuais/figma-vertice/` são origem histórica e não prevalecem nas adaptações nem completam lacunas por iniciativa do agente.

**Reconciliação F6 — DT-33, 29/11/2026:** a implementação não fica restrita ao frontend quando uma informação necessária ao protótipo aprovado faltar na API. Permitir somente consultas/projeções simples sobre dados existentes, campos aditivos de resposta e endpoints mínimos de leitura, registrando lacuna, contrato, empresa no servidor, compatibilidade, origem histórica e teste antes do código. Não é autorização para novas entidades, migrations, escritas, cálculos/regras, permissões, infraestrutura ou dependências. Dado fictício ou seletor de cenários não entra no produto, mas a interação visual demonstrada deve funcionar com dados/serviços reais. Alteração backend exige `scripts/verificar.sh --backend` uma vez no bloco e `scripts/verificar.sh --integracao --filtro '<classes afetadas>'` com SQL real, incluindo contrato, negação anônima, isolamento A/B e histórico pertinente. Sem backend alterado, não executar essas verificações adicionais. Documentação não comprova implementação nem autoriza Apply.

Evidências locais da F2 em 23/11/2026: o Apply `fase-2-cadastros` registra 34/34 tarefas implementadas e verificadas. Comandos, ambiente, resultados e limitações estão em `openspec/changes/archive/2026-11-23-fase-2-cadastros/verificacao-integracao.md` e nas quatro verificações por capability. Build backend sem avisos/erros; domínio 40, aplicação 48, integração SQL 109, Vitest 111 e Playwright 8 aprovados durante a implementação. Na preparação do PR, build backend, domínio, aplicação, Vitest e build frontend foram reexecutados com sucesso. SQL e Playwright não foram reexecutados por orientação expressa do solicitante, que autorizou utilizar as evidências anteriores e informou validações manuais próprias, sem detalhar cenários. No fechamento SDD posterior do PR #3, passaram a validação estrita das 7 specs e das 3 changes arquivadas e a comparação integral dos 26 requisitos/81 cenários sincronizados; não houve nova execução das suítes da aplicação. Esses resultados não aprovam a fase nem autorizam uso real; o checklist consolidado e os gates de revisão/entrega não foram substituídos pelo contador de tarefas. A entrega solicitada limita-se a commits, PR e fechamento SDD, sem integração, homologação ou publicação.

PRs de implementação serão pequenos, na feature branch da fase, para a `main`, com o template do repositório e com RF, RNF, DT, fase e tarefas reais. Este documento não abre PR.

### 8.1 Gate local F2 → planejamento da F3 — 23/11/2026

- Após solicitar a revisão do gate, o solicitante escolheu **“Aceitar gate local e prosseguir”** via `question`: aceitou as evidências históricas para F2-01 a F2-06 e autorizou consolidar este TDD e iniciar somente o `propose` e os protótipos da F3. Não aprovou antecipadamente a SDD nem autorizou implementação funcional.
- A revisão confrontou o roadmap com os cinco registros `verificacao-*.md`, as 34 tarefas arquivadas, os mapeamentos/índices, filtros de empresa, unidade de trabalho, testes SQL/HTTP, jornada J-02 e telas integradas. F2-01: verificação de grupos/planos; F2-02: veículos; F2-03: pessoas; F2-04: preços/serviços; F2-05: testes de schema e reutilização de identidade; F2-06: verificações de UI e integração. Todos os registros estão em `openspec/changes/archive/2026-11-23-fase-2-cadastros/`.
- O GitHub confirmou o PR #3 como `MERGED`, em 23/11/2026 às 18:06:52 UTC, commit `ba0e1cc214817cbf23ab1ebf587c4149dd9f1503`. A consulta não trouxe revisões nem checks de CI; merge não foi tratado como evidência dessas atividades.
- Executados nesta revisão: `openspec validate --specs --strict --no-interactive` (7 aprovadas), `openspec validate --archived --strict --no-interactive` (3 aprovadas) e `openspec schema validate prototype-first` (aprovado). Builds, MSTest, SQL e Playwright **não foram reexecutados**. Os totais da F2 no parágrafo anterior são históricos; os 8 testes Playwright incluem um de protótipo, não oito jornadas reais.
- A aceitação encerra o gate cadastral local, não certifica acessibilidade, segurança independente, homologação ou produção. Bloqueios com aluguel real, disponibilidade, preços/snapshots contratuais e ausência de transferência de contratos após reutilização de documentos/placa continuam exigindo provas em F3/F4. Fotos continuam na F5. Os indicadores da F1 não foram alterados nesta revisão.

### 8.2 Aprovação da SDD da F3 e preparação do Apply — 23/11/2026

- O pedido inicial nomeou `fase-3-contratacao`, inexistente na CLI. Via `question`, o solicitante selecionou `fase-3-contratacao-calculo`, autorizando usar o planejamento local na branch atual e preservar as alterações preexistentes no TDD e na change.
- Após leitura de proposal, três specs, protótipo, design e tarefas, o solicitante escolheu **“Aprovar e implementar”** via `question`, aprovando explicitamente SDD/protótipo e DT-23/DT-24 e autorizando a implementação nesta execução. Também escolheu **“Autorizar restore fixado”**, sem novas bibliotecas, atualizações ou provisionamento.
- A branch `feat/fase-3-contratacao-calculo` está na base `ba0e1cc`; após `git fetch origin`, `HEAD...origin/main` apresentou `0/0`. Código ainda não alterado nesta preparação. OpenSpec reconheceu schema `prototype-first`, estado `ready` e 0/22 tarefas concluídas; validação estrita da change aprovada.
- `dotnet restore Locadora.slnx` e `dotnet build Locadora.slnx --no-restore`, em `app/backend`, passaram (zero avisos/erros). `npm run build`, em `app/frontend`, passou. SDK 10.0.112, runtime 10.0.15, Node 24.21.0 e npm 11.19.0; manifests/lockfiles preservados. `npm ls --depth=0` confirmou as dependências instaladas de frontend/e2e; `dotnet-ef` global 10.0.12 disponível.
- Compatibilidade Angular 22/Node 24/TypeScript 6/RxJS 7 conferida na documentação oficial; Signal Forms consultado via Context7 e documentação oficial v22; transações, concorrência e resultado incerto de commit consultados no Context7 de EF Core. Essas consultas não substituem testes.
- `LOCADORA_SQL_CONNECTION` está ausente no processo. O container local `locadora-sqlserver-1` aparece saudável em loopback, mas isso não comprova acesso SQL nem autoriza obter credenciais. Integração SQL e Playwright ainda não executados; acesso ao banco precisa ser esclarecido antes da etapa dependente. Evidências incrementais em `openspec/changes/archive/2026-11-24-fase-3-contratacao-calculo/verificacao-implementacao.md`.
- Posteriormente, o solicitante autorizou via `question` o uso da conexão local existente, somente no processo dos testes e com catálogos isolados. Domínio 40/40 e aplicação 48/48 passaram antes do reinício do servidor; Vitest 111/111 passou na retomada. Integração SQL falhou na inicialização por indisponibilidade TCP (erro 35): após o reinício, o container do projeto não constava em execução e loopback 1433 estava inacessível. Nenhum cenário SQL foi confirmado; Apply pausado na preparação, sem código implementado.
- Bloqueio resolvido após autorização **“Reiniciar container existente”** via `question`: `docker start locadora-sqlserver-1`, preservando configuração/volume. Integração SQL reexecutada: **109/109 aprovados**. Tarefa preparatória 1.1 concluída; baseline de F1/F2, sem marcar indicadores funcionais da F3.

### 8.3 Implementação e verificação local da F3 — 24/11/2026

- Retomado OpenSpec Apply na change `fase-3-contratacao-calculo`, schema `prototype-first`, branch `feat/fase-3-contratacao-calculo` na base `ba0e1cc`, preservando o trabalho local anterior. As tarefas não foram consideradas prontas somente pelo contador 19/22.
- O solicitante autorizou via `question` reiniciar o SQL Server existente e reutilizar a conexão local apenas nos processos de teste, com catálogos isolados, sem exibir/persistir segredos nem aplicar migrations no catálogo de desenvolvimento. Não foram instaladas/atualizadas dependências, recriados volumes ou provisionados serviços.
- Implementação em `app/`: módulo `Modulos/Locacoes` nas quatro camadas, migration incremental, cálculo/elegibilidade, snapshots/revisões append-only, consultas tenant-aware, estimativa, contratação idempotente, edição com ETag e quatro adaptadores reais de bloqueios cadastrais. Angular integra formulário Signal Forms, seleção paginada, estimativa remota, lista e consulta lateral no shell existente.
- **F3-01 / CA-07:** `TempoElegibilidadeTests`, `CalculadoraLocacaoTests` e `AluguelTests` provam diárias por duração UTC, B=500/300/200, adicionais=74, estimativa=274, 1,005→1,01, componentes e caução separada. K conhecido é entrada do calculador puro para CA-07, não autorização de rota/total final. A UI informa parcelas conhecidas e pendências.
- **F3-02 / CA-06:** `SchemaLocacoesTests`, `IntegridadeLocacoesTests`, `ContratacaoSqlTests` e `IdempotenciaLocacoesTests` exercitam SQL Server real, índice de aberto, transação/lock de empresa, rollback de contrato/revisão/itens/estimativa/auditoria/resultado, concorrência em conexões independentes e replay da revisão original após edição/commit incerto. Não há expurgo de chaves ou retry de provider sobreposto.
- **F3-03 / CA-06:** `EdicaoLocacoesTests` e `EdicaoConcorrenciaTests` comprovam saída imutável, preço mantido/novo, revisão anterior, incremento de versão, troca atômica, disputa de edição/troca versus contratação e recarga em conflito. J-03 real por teclado foi executada em 1440 px e 390 px, com criação, reajuste, remoção/inclusão/reinclusão de itens, consulta e preservação da saída.
- **F3-04:** `BloqueiosCadastraisSqlTests` e `ConsultasAlugueisSqlTests` verificam snapshots, bloqueios com aluguel real, CNH indireta, plano em revisão histórica, liberação de identidade substituída, filtros e tenant no histórico. A jornada real também nega exclusões e IDs externos usando duas empresas. Reutilização de documento/placa que exige contrato concluído continua na F4, conforme a spec.
- Correções da verificação final: guard de saída durante envio/incerteza, congelamento nativo por teclado, manutenção de intenção negada/incerta, reautenticação do mesmo ator na própria página, preço preservado também na seleção, recarga 412 com versão/base atualizadas, erros de servidor associados aos campos, descarte de leitura obsoleta, resumo mascarado e parâmetros/capacidade contratuais. Instantes da UI usam `Intl` em São Paulo, inclusive meia-noite e rejeição de horário histórico inexistente/ambíguo sem desambiguação.
- O solicitante escolheu via `question` **“Implementar rotas dedicadas”**: `/alugueis/nova` e `/alugueis/:id/editar` implementadas além da listagem, lazy e protegidas por sessão/guard. Não foi aceita a composição provisória somente em `/alugueis`. O aviso de sucesso usa `NavigationExtras.info` transitório, não armazenamento persistente do navegador.
- **Contratos materializados:** GET lista/detalhe, POST estimativas/criação e PUT edição em `/api/v1/alugueis`; lista `items/page/pageSize/total` (20 por padrão, máximo 100), filtros estado/veículo/saída `[início,fim)`, ordem saída desc/ID asc; `If-Match` na edição e prévia contextual; `Idempotency-Key` GUID obrigatória na criação; 201/Location/ETag, 200 e problemas 400/401/403/404/409/412/428/503 conforme contexto. Decimais em strings, UTC no transporte e offset obrigatório de entrada; CORS admite a chave somente para a origem configurada. 403 de módulo é ensaiado com política sintética no host de teste, sem criar novos perfis na v1.
- Regressão completa confirmada: build .NET sem avisos/erros; domínio **65/65**, aplicação **57/57**, SQL **161/161** (incluindo as quatro corridas cadastrais), Vitest **142/142**, build Angular e Playwright **15/15** aprovados. A suíte completa do navegador durou 6,1 min e contém um teste de protótipo, não quinze jornadas reais de backend. As seis provas J-03 passaram, incluindo retry de cálculo após correção da mensagem genérica. Na inspeção final das capturas, validade e capacidade do drawer foram formatadas em pt-BR; repetidos Vitest **142/142**, build Angular e J-03 **6/6** (2,4 min) com sucesso. Esses seis são reexecução do subconjunto, não se somam aos quinze.
- Paridade das três specs/protótipo verificada nos dois sentidos; desktop/390 px e reflow equivalente a 200% por viewport CSS de 720 px, foco/erros/diálogo e contraste primário ≥4,5:1. A equivalência de layout não constitui ensaio de zoom nativo em todos os navegadores; não houve leitor de tela ou certificação de acessibilidade. Validação estrita OpenSpec, `git diff --check`, whitespace dos arquivos novos e triagem de padrões de segredo passaram; isso não é auditoria independente de segurança. Tailwind 4.3.5/Lucide 1.77.0 existentes preservados, sem CSS/fixtures do protótipo no runtime.
- Falhas intermediárias e comandos completos estão em `openspec/changes/archive/2026-11-24-fase-3-contratacao-calculo/verificacao-implementacao.md`. A primeira execução SQL desta retomada falhou por relógio real de teste; corrigido `TimeProvider` no host HTTP, não o cálculo de produção. Não somar execuções direcionadas/repetidas aos totais completos.
- **Gate local aceito:** após apresentação das evidências, resultados e limitações acima, o solicitante escolheu **“Aceitar gate local”** via `question` em 24/11/2026. F3-01 a F3-05 / CA-06 e CA-07 no recorte aprovado conferidos e tarefa 5.3 concluída; Apply **22/22**. As caixas refletem execução/inspeção e aceite explícito, não mera existência de código/protótipo nem contador OpenSpec.
- Nenhum commit, PR, Sync/Archive ou merge desta change executado ou autorizado por esse aceite. Revisão independente, integração, homologação, publicação e acessibilidade certificada não são inferidas de testes locais. CA-10/CA-12 na parte de concluídos e RN-07/08 pertencem à F4; fotos à F5 e publicação à F6. O aceite não inicia essas fases nem autoriza uso real; a v1 não está concluída.

### 8.4 Preparação dos commits e PR da F3 — 24/11/2026

- Novo pedido do solicitante autoriza revisar/organizar commits da `feat/fase-3-contratacao-calculo` e abrir PR Ready for review para `main`, sem merge. Branch originalmente na `main` sincronizada (`ba0e1cc`); alterações preexistentes preservadas, sem mudança funcional nesta preparação.
- Revalidação autorizada via `question`, com conexão local somente nos subprocessos e SQL Server real/catálogos de teste: build .NET sem avisos/erros, domínio **65/65**, aplicação **57/57**, integração **161/161**, Vitest **142/142**, build Angular e Playwright completo **15/15** aprovados. Não somar esses totais aos históricos da implementação.
- Compilações isoladas dos cinco commits backend e dois frontend também passaram, sem restore/instalação de dependências. OpenSpec estrito **8/8**, whitespace e triagem de padrões de segredo aprovados; não equivalem a revisão independente, segurança ou acessibilidade certificadas.
- Histórico organizado por especificação, cálculo, agregado, casos de uso, persistência, API, serviços/interface, E2E e consolidação documental. Evidências e limites em `openspec/changes/archive/2026-11-24-fase-3-contratacao-calculo/verificacao-pr.md`. API/SPA de testes encerradas, SQL existente preservado saudável.
- PR usa o template e as labels existentes `enhancement`/`documentation`; publicação do PR não significa aprovação ou integração. Sync/Archive permaneceram fora daquele pedido, com change então ativa; o fechamento posterior está registrado na §8.5. Não houve homologação, publicação, início de F4/F5/F6 ou autorização de uso real.

### 8.5 Sync e Archive da F3 na PR #4 — 24/11/2026

- Pedido posterior autoriza Sync/Archive antes do merge e um novo commit na mesma PR #4. Após apresentação das três capacidades e do estado da change, o solicitante confirmou **“Sync e Archive (Recommended)”** via `question`. Não autoriza executar o merge, excluir branches, publicar ou iniciar outra fase.
- Conferidos OpenSpec 1.16.1, `openspec/config.yaml`, raiz local, schema `prototype-first`, artefatos completos e tarefas **22/22**. Branch `feat/fase-3-contratacao-calculo`, working tree inicialmente limpo e alinhamento `0/0` com a origem após fetch; PR #4 aberta, não Draft, destino `main`.
- Sync criou `openspec/specs/locacoes/{calculo,consulta,contratacao}/spec.md`, preservando literalmente Purpose, **22 requisitos e 69 cenários** dos deltas; somente título e seção de requisitos foram normalizados para especificação principal. Não houve remoção, renomeação, mudança de regra, decisão técnica ou implementação em `app/`.
- Change movida para `openspec/changes/archive/2026-11-24-fase-3-contratacao-calculo/`. Comparação SHA-256 confirmou os **12 arquivos originais integralmente preservados**, incluindo `.openspec.yaml`, protótipo, tarefas e evidências. Registros anteriores refletem as autorizações da época; este fechamento os sucede.
- Validações efetivamente executadas: comparação integral delta/main sem diferenças além da normalização; `openspec validate --specs --strict --no-interactive` e `--all` (**10/10** cada); `openspec validate --archived --strict --no-interactive` (**4/4**); `openspec list --json` sem changes ativas. Evidências e limites em `verificacao-fechamento.md` no arquivo da change.
- Builds, MSTest, SQL, Vitest e Playwright não reexecutados neste fechamento exclusivamente documental; resultados anteriores permanecem históricos. Arquivamento não significa merge, revisão independente, homologação, publicação ou conclusão da v1.

### 8.6 Planejamento Schema/Prototype-first da F4 — 24/11/2026

- Pedido atual autoriza iniciar **Propose**, artefatos SDD e prototipação da F4. Não aprova antecipadamente as especificações, DT-25–27 ou implementação. F4-01 a F4-05 permanecem desmarcados.
- Pré-requisitos consultados: gate local F3 da §8.3 e PR #4 confirmado como `MERGED` em 24/11/2026 às 16:26:26 UTC, commit `a2e90836aacaa6f4078c5537b5e916f43b2098fa`. `git fetch origin` confirmou `main...origin/main` 0/0 e working tree limpo antes da criação de `feat/fase-4-devolucao-operacao-local`.
- OpenSpec 1.16.1 disponível, raiz local resolvida por `list/context`, `prototype-first` configurado e schema validado. Change `openspec/changes/fase-4-devolucao-operacao-local/`: proposal, deltas `locacoes/devolucao`, `locacoes/calculo` e `locacoes/consulta`, protótipos HTML autocontidos, design e tarefas de implementação.
- Os deltas evoluem as restrições temporais da F3 sem reescrever o arquivo histórico ou sincronizar specs principais antes da aprovação. Protótipos tomam como referência as telas/código existentes, não inventam funcionalidades de F5/F6.
- DT-25–27 estão registradas como **propostas**. Gates futuros: revisão/aprovação via `question`, novo pedido de Apply, implementação/testes reais, aceite local e entrega por PR. Nenhum indicador de F4 ou da v1 é concluído pela existência dos artefatos.
- Resultados da verificação exclusiva de planejamento/protótipos e suas limitações ficam em `openspec/changes/fase-4-devolucao-operacao-local/verificacao-planejamento.md`. Não houve código funcional em `app/`, nova dependência, acesso a credenciais, banco SQL, homologação ou publicação nesta preparação.

### 8.7 Aprovação da SDD e início do Apply da F4 — 24/11/2026

- O solicitante declarou os artefatos aprovados e pediu explicitamente OpenSpec Apply para `fase-4-devolucao-operacao-local`. Após leitura integral dos artefatos, confirmou **“Aprovar e implementar”** via `question`, incluindo proposal, três deltas, dois protótipos, design e DT-25–27 (tarefa 1.1).
- Escolheu **“Autorizar ambiente local”** via `question`: permite usar configuração/credenciais locais existentes sem exibi-las, conexão ao SQL local, migrations e testes em catálogos isolados e processos locais API/Angular. Não autoriza instalar dependências, provisionar serviços, apagar volumes ou acessar produção.
- Branch existente `feat/fase-4-devolucao-operacao-local`, base `a2e9083` igual à `main` local; alterações preexistentes no TDD e planejamento preservadas. OpenSpec resolveu raiz local, schema `prototype-first`, estado `ready` e 0/22 tarefas antes desta execução.
- Evidências incrementais em `openspec/changes/fase-4-devolucao-operacao-local/verificacao-implementacao.md`. Aprovação e autorização de ambiente não concluem implementação, testes, F4, homologação ou publicação. Commits, PR e Sync/Archive dependem do pedido de entrega.
- Baseline sem restore aprovado: build .NET zero avisos/erros, domínio **65/65**, aplicação **57/57**, Vitest **142/142** e build Angular. OpenSpec estrito/schema aprovados. Após autorização para recriar somente o container e assumir o serviço `infra`, `infra-sqlserver-1` iniciou com o volume existente `infra_locadora-sql`; nenhum volume foi removido. Baseline SQL falhou na inicialização por autenticação de `sa` rejeitada com a conexão local configurada, sem validar cenários/migrations. Tarefa 1.2 pendente e código funcional ainda não iniciado; não redefinir credenciais por inferência.
- Após o bloqueio, solicitante escolheu **“Pausar Apply”** via `question`. Progresso **1/22**, sem implementar tarefas posteriores, commits ou PR. Retomar após disponibilizar conexão local válida; ambiente e volume preservados.
- Diagnóstico posterior corrigiu a identificação do volume: `infra_locadora-sql` não era o volume do container `locadora-sqlserver-1`; eventos Docker registraram remoção de `locadora_locadora-sql` por origem não identificada. Solicitante declarou os dados descartáveis e autorizou SQL limpo pelo Compose original. Após autorização via `question` para parar somente o container equivocado `infra-sqlserver-1`, criado `locadora-sqlserver-1` com volume novo `locadora_locadora-sql`, imagem fixada e projeto `locadora`, sem `-p infra`. Healthcheck aprovado e autenticação TCP em `master` confirmada como Developer. Compose, `.env` e User Secrets preservados byte a byte; nenhuma redefinição de senha, remoção de recurso adicional ou mudança arquitetural. Baseline SQL/E2E iniciado somente após essa confirmação; resultados em `verificacao-implementacao.md`.
- Baseline posterior confirmado: integração SQL **161/161**, zero falhas/ignorados, **1 min 29 s**; Playwright existente **15/15**, **5,6 min**, duas origens e dados de teste. Esses resultados verificam F1–F3, não implementam F4. Solicitante determinou **não continuar o Apply após o E2E**, para retomar em outra conversa: mantido **1/22**, tarefa 1.2 pendente para revisão/encerramento na retomada, sem iniciar 2.1. SQL correto permanece healthy e container equivocado parado; handoff em `verificacao-implementacao.md`. Nenhum commit ou PR.
- Na retomada solicitada em 24/11/2026, conferidos novamente artefatos, branch/base, ausência de mudanças funcionais, SDKs/manifests, OpenSpec/schema e infraestrutura correta saudável, sem start/stop ou acesso/modificação de segredos. Baseline anterior revisado (builds, 65 domínio, 57 aplicação, 142 Vitest, 161 SQL, 15 E2E), não reexecutado nesta conferência. Tarefa **1.2 concluída**, seguindo para 2.1; detalhes e limitações em `verificacao-implementacao.md`. Nenhum gate funcional F4, commit ou PR concluído por essa preparação.
- Tarefa **2.1 implementada e verificada**: cálculo final puro separado da estimativa (`devolucao-v1`), reutilizando plano/adicionais F3, com combustível decimal/versionado, multa sobre B arredondado, origens preservadas, limites e caução fora do total. Build .NET sem avisos/erros, domínio **87/87** (22 novos casos) e aplicação **57/57**. Precisão, contratos, rastreio RN-01–09/CA-07/08/09 e falhas intermediárias em `openspec/changes/fase-4-devolucao-operacao-local/verificacao-calculo.md`. Não há fechamento do agregado, seleção SQL de vigência, API ou interface F4 nesta entrega; sem reexecução de SQL/Vitest/E2E e sem marcar F4-01–05. Próximo item **2.2**; sem commits/PR.
- Após novo pedido para seguir as próximas tarefas, concluídas **2.2, 3.1, 3.2, 3.3, 4.1 e 4.2**, nessa ordem: agregado de fechamento/final imutável, portas específicas, migration `DevolucaoFase4`, guarda append-only/tenant/transação, recuperação persistida por operação/chave, prévia/aceite canônico e conclusão sob lock existente. Domain/Application permanecem sem dependências HTTP/EF. Evidências em `verificacao-implementacao.md` e `verificacao-persistencia.md` da change. Domínio **94/94**, aplicação **65/65**, regressão SQL completa **168/168** na 3.2 e conjuntos SQL posteriores **2/2**, **4/4** e **11/11** nas tarefas seguintes (não são uma nova regressão completa nem devem ser somados a ela). **4.3 em verificação** de commit incerto/replay; resultados serão registrados após término. Nenhum endpoint/interface F4, gate de fase, commit ou PR concluído; SQL original/configuração/segredos preservados.
- **4.3 concluída** após provas de commit incerto/replay, ocultação/reajuste/nova ocupação, conflitos de chave e concorrência da mesma intenção. Regressão backend executada: build zero avisos/erros, domínio **94/94**, aplicação **65/65**, SQL real completo **189/189**, zero falhas/ignorados (2 min 38 s). Nenhum HTTP/interface F4 exposto nem critério da fase marcado; próximo item 5.1. Detalhes e limites na evidência incremental da change.
- **5.1–5.3 concluídas na retomada anterior**, com histórico/referências SQL paginados, ocultação transacional e integridade após mudanças/reuso de identidades; evidências em `verificacao-historico.md` da change. **6.1 concluída nesta retomada**: endpoints HTTP prévia/conclusão/ocultação/referências e GETs aditivos materializam DT-25/26. Forma pública detalhada em `app/backend/contratos-devolucao.md` e OpenAPI gerado, com decimais string, UTC/offset obrigatório, ETags e projeções distintas de consulta corrente/replay da criação. Sem divergência das decisões aprovadas. Build zero avisos/erros, subconjunto HTTP F3/F4 + consultas F3 **15/15** em SQL real. Segurança/precondições completas em 6.2, UI em 7/8 e gate em 9 continuam pendentes; nenhum aceite de fase, commit ou PR.

- **6.2 concluída**: precondições/idempotência/aceite, isolamento A/B inclusive ocultos e replay, no-store e problemas sanitizados testados no HTTP. Login HTTP real do mesmo ator após logout recupera corpo/ETag originais mesmo após ocultação/nova ocupação. Respostas bearer 401/403 do prefixo `/api/v1/alugueis` materializam ProblemDetails sanitizado com correlação/no-store; demais áreas preservadas. Build zero avisos/erros; domínio **94/94**, aplicação **65/65**, SQL completo **206/206**, zero falhas/ignorados, 1 min 43 s. Falhas intermediárias e ajustes de setup/allowlist em `verificacao-implementacao.md`. Próxima tarefa 7.1; UI/paridade e gate integrado ainda não concluídos. Sem commits/PR.

- **7.1 concluída**: rota lazy protegida/acesso por lista e drawer, serviço tipado de devolução, Signal Forms com três entradas, contexto preservado, taxas paginadas não contratadas e carga/erro/vazio/foco. Vitest completo **153/153**, build Angular aprovado. Evidências e falhas intermediárias na change. Apenas recorte de entrada do protótipo entregue; prévia/confirmação/recuperação/final e paridade integral continuam em 7.2/7.3. Sem gate F4, commits ou PR.

- **7.2 concluída**: prévia/aceite remotos, invalidação, conflitos e intenção original somente em memória; congelamento Signal Forms/fieldset e proteção de navegação/recarga, recuperação/reautenticação do mesmo ator. Vitest direcionado **13/13**, build Angular e Playwright direcionado **1/1** com commit real/resposta abortada, login real e replay original em duas origens/SQL. Limite: 401 da recuperação é injetado para testar a UI, enquanto revogação real foi testada em 6.2. Próximo 7.3 (final/consulta/paridade); fase não concluída.

- **7.3 concluída**: final retornado/consulta somente leitura e paridade bidirecional da devolução registrados em `verificacao-interface-devolucao.md`. Build Angular aprovado, Vitest direcionado **14/14**, Playwright F4 **3/3**, 1,5 min: J-04 1440/390, finais CA-08 334/354, disponibilidade/nova ocupação e foco/teclado/reflow. Capturas inspecionadas; limite de 720 px como aproximação, não zoom nativo. Histórico/ocultação UI e gate local continuam pendentes.

- **8.1 concluída**: lista/filtros de concluídos/ocultos, distinção estimativa/final, paginação com filtros aplicados e seletor histórico completo. Vitest completo **163/163**, build Angular aprovado. Somente referências de contratos da empresa, não frota ativa. Consulta final/ocultação e paridade do histórico em 8.2, gate integrado em 9 ainda pendentes.

- **8.2 concluída**: drawer final/ocultos e diálogo transacional de ocultação com versão, foco, envio e atualização após resultado incerto. Vitest direcionado **20/20**, Playwright J-05 **2/2**, 1,2 min, resposta perdida após DELETE com commit real; footer sem recorte em 1440/390/720 após correção visual. Evidências/paridade em `verificacao-interface-historico.md`. Gate integrado 9.1 e aceite explícito 9.2 ainda pendentes; sem commits/PR.

- **9.1 executada/concluída como regressão e registro**: build .NET zero avisos/erros; domínio **94/94**, aplicação **65/65**, SQL completo **206/206**, Vitest **168/168** e build Angular aprovados. Playwright completo **19 aprovados/1 falha** (8,8 min); falha de carregamento antes do login de preços investigada e reexecutada sem mudança de código/configuração/timeouts: **1/1 aprovado** (43,5 s). Não houve execução completa única de 20/20; causa raiz do comportamento intermitente não está comprovada. Matriz/ressalvas em `verificacao-gate-local.md`. **9.2 e os critérios de saída da fase aguardam aceite local explícito via `question`**, não inferido do pedido de implementar as duas tarefas finais. Sem commits/PR.

- **9.2 concluída/aceite local obtido**: após conferir/apresentar matriz F4-01–05, resultados e ressalva do E2E, solicitante escolheu **“Aceitar F4 local”** via `question` em 24/11/2026. Concluídas as **22/22 tarefas** da change, com a ocorrência intermitente documentada; não representa rodada completa única 20/20, revisão independente, integração ou v1 pronta. F5 e F6 permanecem pendentes. Não foram autorizados/executados commits, PR, Sync/Archive, merge ou publicação por esse aceite.

### 8.8 Preparação da entrega da F4 por PR — 24/11/2026

- Após o aceite local da §8.7, o solicitante pediu explicitamente revisão, commits e abertura do PR da branch `feat/fase-4-devolucao-operacao-local` para `main`. Este pedido autoriza a entrega, não merge, Sync/Archive ou publicação.
- Revisão, revalidações desta preparação, organização dos commits, escopo e riscos registrados em `openspec/changes/fase-4-devolucao-operacao-local/verificacao-entrega.md`. Os registros anteriores de ausência de commits/PR descrevem seus respectivos momentos históricos.
- Migration incremental preserva contratos F3 e não inventa finais; após fechamentos persistidos, rollback para binário F3/Down destrutivo não é permitido. Corrigir adiante preservando histórico, conforme evidência de persistência.
- F4 permanece uma entrega local aceita, não conclusão da v1, homologação ou produção. F5/F6 continuam pendentes.

### 8.9 Planejamento Schema/Prototype-first da F5 — 24/11/2026

- Pedido autoriza Propose, artefatos SDD e prototipação, não Apply. Branch `feat/fase-5-fotos-privadas` criada da branch atual `chore/fluxo-execucao-fases`, commit-base `31cef42163cd077ea4dc7b3462b87d331da9eb69`, por exceção expressa do solicitante à base usual main; working tree inicialmente limpo. Sem commit, PR ou integração nesta etapa.
- CLI OpenSpec resolveu raiz local, schema configurado `prototype-first` e nenhuma change ativa antes da criação. Planejamento em `openspec/changes/fase-5-fotos-privadas/`: proposal, deltas `frota/fotos-privadas` e `cadastros/veiculos`, protótipo autocontido, design e 24 tarefas ainda não executadas, delimitadas em quatro blocos de até seis.
- Referências de UI consultadas: shell cadastral, tokens globais e editor real de veículos. O protótipo conserva a linguagem visual e oferece estados de foto em pt-BR, sem inventar galeria, página nova ou publicação.
- Decisões DT-28–30 confirmadas via `question`; confirmação dessas escolhas não aprova antecipadamente a SDD completa. Também foi confirmada a correção textual de F5-06 para seguir §5.5: indisponibilidade de imagem não impede operações independentes. Sem alteração do PRD ou do cálculo.
- Consulta oficial/Context7 sobre SkiaSharp e SDK R2 registrada no design; instalação, compatibilidade binária, acesso a credenciais, SQL, bucket isolado e gates funcionais permanecem futuros e dependentes de autorização aplicável.
- Resultados reais e limites da verificação de planejamento/protótipo em `verificacao-planejamento.md` da change. F5-01–06 permanecem desmarcados. Não houve implementação funcional em `app/`, homologação, publicação ou conclusão da v1.
- Retomada em 25/11/2026 após reinício do servidor: o solicitante confirmou novamente, via `question`, a distinção entre arquivo/saída de 5 MiB e envelope multipart de 5 MiB + 64 KiB, opção “Aprovar espaço adicional”. §5.5 e os artefatos refletem o esclarecimento; nenhum limite de imagem foi ampliado.

### 8.10 Apply F5 — bloco 1, 25/11/2026

- Via `question`: aprovados SDD/protótipo/contratos do bloco 1, continuidade da base excepcional, preservação dos artefatos existentes, início do SQL local e qualificação/instalação dos pacotes previstos, sem acesso R2 ou publicação.
- SkiaSharp/assets Linux NoDependencies 4.157.0 (MIT) e AWSSDK.S3 4.1.2.1 (Apache-2.0) fixados e qualificados offline com .NET 10.0.112/Linux x64; runtime nativo dentro do cgroup, encerramento por 256 MiB e prazo sintético comprovados no ensaio de `app/backend/ensaios/Fotos.Qualificacao/`. Não é prova R2/F1.
- Domínio de fotos/referência de veículo e schema aditivo com FKs compostas, índice ativo, checks, filtros e guarda implementados. Testes dirigidos: domínio 10/10; persistência SQL 5/5, incluindo F4→F5 com contrato/final preservados e bloqueio de rollback destrutivo com objetos. Evidências completas na retomada e em `app/backend/src/Locadora.Infrastructure/Persistencia/Fotos.md`.
- Ocorrência real: a primeira suíte de processamento compilou, mas falhou (7 aprovados/1 falhou): JPEG sem scan comprimido com SOS/EOI preservados recebeu sucesso do codec. O Apply parou e obteve investigação e decisão condicional explícitas via `question` (DT-31). Ensaio isolado com libjpeg-turbo oficial 3.2.1 e SHA-256 verificado rejeitou cinco negativos/aceitou um válido antes da integração. Nenhuma redução de requisito, instalação global, elevação de privilégios ou R2.
- Processador/supervisor e saneamento **implementados no recorte do bloco, ainda não habilitados pela API**. Validação JPEG adicional só no filho/cgroup; memória/swap/prazo, ambiente mínimo, temporários/retomada e oito orientações ensaiados. Verificação final independente: integração Fotos **17/17**, domínio **101/101**, aplicação **65/65**, nenhum ignorado; build completo inicial sem avisos/erros e builds dirigidos após mudanças. Segredos verificados pelo script e arquivos novos conferidos separadamente. Histórico de falhas/reexecuções preservado na retomada; não somar rodadas.
- Progresso real **6/24**, seis tarefas do bloco 1 concluídas. Retomada em `docs/retomada-fase-5-fotos-privadas.md`; bloco 2 somente em nova sessão. F5-01–06 continuam desmarcados: armazenamento/casos de uso/API/UI/R2 e gates finais não estão concluídos. Sem frontend/E2E/regressão completa nesta sessão, commit, PR, aceite da fase, integração, homologação ou publicação.

### 8.11 Revisão local da DT-28 — 25/11/2026

- Solicitante substituiu duas ações independentes por cadastro e foto opcional coordenados por Salvar veículo. Plano e revisões de cada artefato SDD/protótipo aprovados via `question`, opção “Aprovar revisão e correção”, incluindo continuidade da branch/base excepcional e preservação do working tree.
- Campos primeiro e seleção/prévia ao final; POST JSON e PUT multipart permanecem separados, usando identidade/ETag confirmados. Nenhuma alteração de schema, dependência, transação distribuída, retenção ou protocolo de compensação. Resultado parcial/incerto não é sucesso completo e não repete criação. Edição existente conserva ações próprias de foto e dirty gate.
- Rastreabilidade: RF-06/CA-03 (PRD inalterado), F2-VE-05, F5-FT-01/05/06/09 e DT-28. Artefatos ativos atualizados; seis tarefas corretivas 9.1–9.6 acrescentadas como bloco 5, sem marcar gates 8.*. Specs principais com recorte F2 aguardam Sync/Archive autorizado.
- Verificações e resultados reais desta correção ficam em `docs/retomada-fase-5-fotos-privadas.md`; registros §8.9/8.10 são históricos. F5-01–06 continuam desmarcados. Não houve autorização de R2, credenciais, gate 8.3, commit, push, PR, homologação/publicação nem aceite da fase.

### 8.12 Validação F5 e R2 protegido — 25/11/2026

- Solicitante declarou inspeção manual e aprovação da interface; evidência de aceite restrito, não nova execução do agente nem aceite integral da F5. Depois confirmou configuração local e autorizou validação, escolhendo via `question` “Harness protegido”, sem exclusão física remota, novas bibliotecas ou entrega Git.
- Bloco 4 retomado na mesma branch/base excepcional, com preflight e delimitação 8.1–8.6; após reinício do servidor, SQL do compose iniciado novamente somente por autorização via `question`. Preservados volumes, alterações anteriores e resultados concluídos.
- **8.1/8.2:** SQL/HTTP **26/26** e gate E2E CA-01/03 efetivamente aprovado antes da interrupção da rodada geral; isolamento A/B, anônimo, URL externa, logout, falhas/commit incerto/PUT tardio com retomada e volume reais. Falha inicial do setup de um teste corrigida usando a transação exigida pela guarda, sem relaxar produção.
- **8.4:** integração dirigida **1/1** com porta indisponível e E2E dirigido **1/1** com volume privado da empresa sem permissões, SQL e processador reais; cadastro/listagem/contratação/devolução/ocultação/histórico preservados. E2E usou browser para prévia e HTTP para concluir/consultar; não alegar validação visual integral da conclusão nesse caso.
- **8.3 parcial:** SDK v4/adaptador real em `locadora-veiculos-dev`, duas empresas sintéticas, upload/leitura com MIME/hash/headers, troca, retenção e remoção lógica, falha de leitura injetada após PUT real e compensação durável com DELETE bloqueado. Execução coerente passou dez verificações e conservou quatro objetos; primeira execução parou na expectativa do GET sem assinatura e conservou um objeto. Cinco objetos sintéticos e seus catálogos/manifestos privados permanecem rastreáveis, sem limpeza automática ou política de expurgo aprovada.
- GET S3 sem assinatura retornou **400/InvalidArgument**, não 401/403; registrado como erro de protocolo, sem inferir privacidade em r2.dev/domínios customizados. Não houve DELETE remoto, prova de compensação física, escrita negada pelo provedor nem outage real do R2. O gate 8.3 permanece desmarcado; evidência de painel e provas remotas faltantes continuam pendentes.
- Solicitante confirmou via `question`, opção “Ambos desativados”, ter conferido `r2.dev` desativado e nenhum domínio customizado público ativo. Essa declaração operacional complementa a evidência de privacidade, sem alegar inspeção independente do painel nem concluir o contrato remoto faltante.
- Regressão final: domínio **101/101**, aplicação **66/66**, integração SQL **255/255**, frontend **198/198**, build frontend, segredos oficiais e E2E **30/30**, zero ignorados; OpenSpec estrito/diff aprovados. Auditoria complementar sem valores sensíveis locais em 514 arquivos versionáveis/14 logs; não é auditoria independente integral. Build completo inicial e recompilações dirigidas reaproveitados, sem somar rodadas.
- Resultados/comandos/paths e histórico de falhas em `docs/retomada-fase-5-fotos-privadas.md`; progresso **28/30**, gates 8.1/8.2/8.4/8.5 concluídos, **8.3/8.6 pendentes**. F5-01–06 não foram marcados por inferência; sem aceite integral, homologação, publicação/F6, commit, push, PR, Sync, Archive ou merge.

### 8.13 Revisão da política DT-30 — 25/11/2026

- Produto confirmou que o prazo começa no instante UTC da remoção lógica/substituição, imutável para a operação, nunca na ativação. Via `question`, aprovou individualmente PRD, TDD, proposal, spec de fotos, design, tarefas e registros da revisão. Sem mudança de UX/protótipo/spec cadastral ou de DT-28/29/31.
- Desenho aprovado em §5.5; migration incremental e guardas ainda não implementadas. Inspeção de histórico somente estática, sem acesso a segredos, manifestos ou R2. Preflight aprovado, SQL saudável, sem `--subir`; progresso anterior confirmado em 28/30.
- Tasks reabre 8.2 e 8.5 para a política nova, preservando as evidências antigas, e acrescenta 10.1–10.6 como bloco 6. Após revisão: **26/36**; 8.3/8.6 continuam pendentes e indicadores F5-01–06 desmarcados. Provas remotas e regressão/aceite dos gates ficam para retomada posterior delimitada; não executar dois blocos na mesma sessão.
- A preparação da credencial adicional somente leitura foi autorizada, não sua existência/configuração nem um 403 remoto. Cinco objetos R2 anteriores e catálogos/manifestos permanecem intocados. Não iniciar Development contra registros antigos.
- Esta etapa é documental: sem código/testes da política, host, I/O R2, commit, push, PR, Sync, Archive, merge ou F6. Próximo passo é Apply do bloco 6 após conferir artefatos, preflight e progresso em nova execução; retomada em `docs/retomada-fase-5-fotos-privadas.md`.

### 8.14 Apply do bloco 6 — retenção DT-30, 25/11/2026

- **10.1–10.5 implementadas/verificadas localmente:** instantes imutáveis desde a inativação, piso 30×24h e origem legada; ack de PUT separado da última falha; retry/backoff saturados sem término na quinta; agendamento único atômico na troca/remoção/exclusão do veículo.
- Migration incremental `20261125223023_RetencaoMinimaFotos` preserva a F5 aplicada. SQL sintético com quatro estados legados, contrato e demonstrativo final comprova piso conservador migration+30d, remoção desconhecida nula, falhas reabertas sem perder contador/código/ack comprovado e histórico/rowversions preservados; rollback com evidência é bloqueado.
- Retomada finita sob lease e contexto explícito remove apenas Inativa elegível sem dependência ou nunca ativo com ack seguro. Sem ack, não envia DELETE. Verifica FKs/modelo/schema e referências inclusive de excluído; relação/coluna/view desconhecida ou erro bloqueia. Bloqueio reconhecido recebe backoff `referencia_protegida`, permitindo avanço após dez itens protegidos, sem laço contínuo. I/O permanece fora da transação, até 30s; posse substituída/vencida não conclui retorno antigo.
- Principal: integração Fotos/cadastros/concorrência/persistência devolução/schema **81/81**, zero ignorados (`.tmp/verificacao/20261125-164831-65518/`); unidades após builds dirigidos: domínio **102/102**, aplicação **66/66**, scanner oficial de segredos aprovado (`20261125-165027-66840`). Inclui expurgo real somente de bytes novos sintéticos locais e contrato/revisões/snapshots/final integralmente idênticos depois. Uma rodada independente intermediária **78/78**, anterior aos reforços, é distinguida na retomada.
- Revisão estática independente identificou starvation e lacunas de cobertura; corrigidas/testadas antes de fechar 10.5. Falhas intermediárias e correções reais estão na retomada. Isso não é CI, certificação de segurança, regressão completa 8.5 ou prova do provedor.
- **Gates preservados:** 8.2/8.3/8.5/8.6 e F5-01–06 pendentes. Sem aceite integral da F5, F6, homologação/publicação, uso real, nova infraestrutura Azure, Sync/Archive ou entrega Git. Trabalho preexistente, migration aplicada e cinco objetos/catálogos/manifestos R2 anteriores preservados. Nenhuma requisição R2 executada neste bloco.
- **Reforço final:** visibilidade de metadados SQL precisa ser completa (`VIEW DEFINITION` de banco); sem ela, falhar fechado sem conceder permissão. Teste com usuário sintético sem login provou o bloqueio. Regressão final do principal após esse reforço **82/82**, zero ignorados (`.tmp/verificacao/20261125-170010-72114/`), substituindo 81/81 como rodada final, sem somar resultados.
- **10.6 concluída somente como preparação OFFLINE:** modo novo separado com catálogo novo, manifesto privado anterior ao PUT, flush/fsync de arquivo e diretório, allowlist exata nova e denylist de cinco antigos, decorador/transporte independentes; modo remoto antigo bloqueado. Roteiro de três objetos novos/retencão/compensação/GET somente leitura/PUT 403 e 412 preparado, não executado. Build zero avisos/erros; qualificação final **134 negações**, três remoções **em memória**, cinco antigos **sintéticos** protegidos, rede/SQL/segredos = 0; sem alterar manifestos/catálogos/objetos anteriores reais. Credencial adicional tem entrada segura via terminal/stdin, não foi configurada/inspecionada. Resultados e limitações detalhados na retomada; progresso **32/36**, sem encerrar gates ou F5.

### 8.15 Retomada dos gates — bloco 4, 25/11/2026

- **8.2 revalidada/concluída:** SQL Server e volume privados reais, após a revisão DT-30. Script oficial com filtro de retenção/migration/retomada/gate local/casos/HTTP: integração **40/40**, domínio **102/102**, aplicação **66/66**, zero ignorados; `.tmp/verificacao/20261125-171658-11989/`. Matriz de fronteiras, PUT tardio, DELETE incerto, retries após cinco falhas, concorrência e referências protegidas em `CasosRecuperacao.md`. Não é prova do provedor.
- **8.3 parcial:** credencial adicional configurada pelo solicitante e execução remota autorizada em outra confirmação explícita via `question`. Uma execução do novo modo passou nove verificações em três objetos novos: PUT/GET hash, GET somente leitura/PUT **403 AccessDenied**, PUT condicional **412 PreconditionFailed** com bytes intactos, ativa antiga e antes do piso protegidos, retenção/remoção e compensação com DELETE/HEAD, passagem repetida. Três ausências no manifesto privado novo, catálogo/manifesto conservados; log `.tmp/verificacao/f5-gates-r2-20261125/remoto.log`. Cinco objetos e seus catálogos/manifestos anteriores preservados; sem Development, listagem, limpeza, alteração de credencial/política ou relógio do SO.
- **Bloqueio:** roteiro direto Application/retomada não comprova contrato HTTP integral/proxy/headers, A/B, anônimo/logout/URL externa, negativos de entrada ou falhas de leitura/recuperação com R2. Provas locais e históricas não substituem essas evidências novas. Privacidade pública permanece declaração operacional anterior, não inspeção independente. Preparar cobertura faltante e qualificar offline antes de nova autorização remota; não repetir automaticamente.
- **8.5/8.6 pendentes:** execução interrompida em 8.3 conforme solicitado; sem regressão completa/E2E novos, auditoria integral ou pedido de aceite. Fechamento local: OpenSpec estrito, diff e scanner oficial de segredos aprovados (`.tmp/verificacao/20261125-172014-13970/`), sem inferir auditoria completa de arquivos novos/logs. Progresso **33/36**, F5-01–06 desmarcados; F5 não concluída. Retomada contém comandos, autorizações e limites. Sem F6, publicação, Sync/Archive ou entrega Git.

### 8.16 Continuação local exclusiva de 8.3 — 25/11/2026

- **Reutilização de evidências:** §8.12 contém contrato HTTP↔R2 aprovado (headers/hash/MIME/proxy, A/B bidirecional, anônimo, URL externa e logout); §8.15 complementa com permissão 403, 412 e retenção/compensação físicas da política revisada. Não invalidar essas provas nem repetir operações remotas aprovadas apenas para gerar evidência nova. O diagnóstico de cobertura insuficiente do roteiro novo isolado em §8.15 não significa ausência total do contrato no conjunto histórico. Nenhuma regra/critério foi dispensado; a recuperação revisada é verificada separadamente.
- **Implementado somente em testes:** `FotosHttpTests` reforça Content-Length, ausência de Location/Content-Range, Range/If-None-Match sem 206/304, A/B nos dois sentidos, anônimo/logout em GET/PUT/DELETE, URL JSON/multipart e negativos sem acesso ao objeto solicitado. Retomada real habilitada com destino exclusivo e nenhum trabalho elegível nesses negativos; não afirmar zero I/O técnico global quando houver trabalhos independentes vencidos.
- **HTTP/SQL/volume reais:** novo `GateRecuperacaoFotosHttpTests` qualifica 503 de leitura por arquivo temporariamente indisponível, restauração/reabertura conservando bytes/ID/ETag, falha de confirmação após PUT com ack durável e compensação da nunca ativa no startup real, DELETE com resposta perdida e nova passagem. Referência/estado Ativa/trabalho Retido e catálogo permanecem. Processamento de imagem é controlado; sem alterar runtime/decoder/contratos ou migrations.
- **HTTP com adaptador R2 controlado:** teste adicional em `ArmazenamentoR2Tests` exercita 403/404/503, hash, truncamento e MIME, tradução para 503 `foto_indisponivel` sem detalhe cru, descarte e recuperação mantendo referência/versão/bytes/headers. Overrides S3 sem transporte/rede/credencial real: não são respostas do provedor.
- **Verificação:** build zero avisos/erros, domínio **102/102**, aplicação **66/66** (`.tmp/verificacao/20261125-172809-18013/`). Rodada final independente dirigida **16/16**, zero falhas/ignorados (`.tmp/verificacao/20261125-173135-20447/`), após revisão estática e reforços. Resultados intermediários e cobertura acumulada em `app/backend/ensaios/Fotos.R2/CoberturaGate83.md` e na retomada.
- **Limitação remota restante:** falha de leitura realmente originada no R2 não se presume das falhas controladas/local nem da negação de escrita. Prova mínima candidata: GET assinado único de chave nova já registrada ausente na execução de retenção; 404/NoSuchKey é ausência, não outage/AccessDenied. Necessita modo seguro dedicado/qualificação offline e autorização específica; não executar o modo antigo ou repetir o roteiro aprovado. Sem acesso R2 nesta continuação, alteração de credencial/política ou leitura dos manifestos antigos.
- **Preparação local posterior autorizada:** modo dedicado em `app/backend/ensaios/Fotos.R2/LeituraAusente/`, sem alteração de requisitos/contratos ou runtime. Leitura futura somente do manifesto fixo `r2-retencao-ceffa25bc9224931926098c224ae8b63`, reaproveitando sua denylist de cinco; três novos ausentes conferidos, seleção única determinística pela menor chave ordinal e nenhuma alternativa/retry. Reutiliza validação de destino/canonicalização/headers e factory existente, com restrição GET-only e cota atômica de um encaminhamento. Query vazia ou somente `x-id=GetObject`, sem proxy/cookies/redirect, SDK retry zero e deadline 30s. Arquivo privado comparado integralmente antes do envio, sem escrever no manifesto; sem SQL/host/retomada. Cota por execução não impede novos processos; filesystem mantém limite TOCTOU contra ator local com escrita concorrente.
- **Qualificação posterior, não R2:** principal compilou harness sem restore, zero avisos/erros, e aprovou **81 negações / 7 classificações SDK sintéticas**, corrida, erros/cancelamento, integridade e compatibilidade com serializador real. Regressões offline das barreiras: **134** negações de retenção e sete originais; três modos remotos negados antes de qualquer acesso, com sinais explicitamente ausentes. Logs finais `.tmp/verificacao/f5-leitura-offline-final-v2/`; rodada anterior falhou no cancelamento prévio e foi corrigida com verificação explícita do token na factory. Assertiva inicial de assinatura ajustada ao header bruto do SDK. Verificador independente só executou script oficial `--backend --sem-build`: **102/102** domínio e **66/66** aplicação, zero ignorados (`.tmp/verificacao/20261125-180220-36392/`); não executou harness por restrição própria. Integração **16/16** anterior reutilizada, não repetida.
- **Autorização e ambiente desta preparação:** nenhuma operação R2, abertura de manifesto real, acesso a User Secrets, alteração de objetos/catálogos/credenciais ou API Development. Preflight executado com caminho de segredos inexistente mediante `question`: SQL saudável, volume presente, falha de conexão deliberadamente não verificada e aviso de trabalho preexistente; não é aprovação integral do ambiente. Modo futuro exige outra autorização específica via `question`; sinal não secreto de ambiente não a substitui. Apenas 404 junto de NoSuchKey comprova o cenário candidato; isso não significa outage nem encerra automaticamente o gate.
- **Observação remota posterior especificamente autorizada:** após preparo/revisão/qualificação, solicitante escolheu “Autorizar um GET real” em nova `question`. Uma execução de `--executar-leitura-ausente-dev`, binário qualificado sem build/restore, retornou exit **0** e **404/NoSuchKey real**, com exatamente um encaminhamento exigido pelo modo; ausência do objeto, não outage/AccessDenied nem nova prova de recuperação HTTP. Credencial adicional carregada somente pelo processo autorizado, sem exposição de valores; manifesto aprovado somente leitura. Sem retry/fallback, outras operações R2, SQL/Development ou alteração de objetos/catálogos/manifestos/credenciais. Log privado `.tmp/verificacao/f5-get-unico-r2-c0f13187d03a4d68a6a433452a9c1b5d/resultado.log`. Autorização consumida, proibida repetição sem nova `question`; provas anteriores reutilizadas. A observação mínima candidata foi obtida, mas o gate depende de consolidação dos critérios obrigatórios, sem aceite inferido.
- **Gates:** 8.3 permanece parcial, progresso **33/36** e F5-01–06 desmarcados. 8.5/8.6 não iniciados; sem F6, Sync, Archive ou entrega Git.

### 8.17 Fechamento reduzido de 8.5 — 26/11/2026

Por decisão do solicitante em 26/11/2026, o fechamento de 8.5 dispensa uma nova
regressão integrada completa e um novo E2E completo, reutilizando as evidências
dirigidas aprovadas e suas limitações. Permanecem obrigatórios build final,
auditoria de dados/segredos e verificações documentais/OpenSpec. A dispensa não
comprova a composição final integral: persistem riscos de regressões transversais
e interações completas no navegador não revalidadas. Não altera requisitos
funcionais nem autoriza R2 ou publicação. 8.3 aguarda consolidação; 8.5 aguarda
as verificações mantidas; 8.6 exige aprovação posterior. Nenhum gate ou indicador
F5 é concluído por esta revisão.

Texto enxuto aprovado via `question`; os registros anteriores permanecem
históricos. Escopo operacional e condições detalhados no `design.md` e na tarefa
8.5 da change `fase-5-fotos-privadas`. Não foi executado build, teste ou auditoria
de dados nesta revisão documental.

### 8.18 Fechamento e aceite local da F5 — 26/11/2026

- **8.3 consolidada:** contrato HTTP↔R2 histórico (dez verificações), política DT-30 remota revisada (nove verificações), GET único real 404/NoSuchKey e reforços locais 16/16/8.2 40/40. Não somar rodadas nem chamar injeção/404 de outage. Bucket sem r2.dev/domínio público conforme declaração operacional do solicitante; sem inspeção independente do painel. Revisão estática do explorador confirmou cobertura acumulada, não execução remota nova.
- **8.5 executada/aprovada:** builds finais backend/processador e harness com zero avisos/erros; produção frontend aprovada. Script oficial: domínio **102/102**, aplicação **66/66**, frontend dirigido **86/86** em seis arquivos, scanner aprovado; logs `.tmp/verificacao/20261126-140031-315302/`. Build harness em `.tmp/verificacao/f5-fechamento-20261126/harness-build.log`. OpenSpec estrito/diff aprovados. Principal executou tudo; verificador bloqueado por permissão, sem execução independente nova.
- **Auditoria complementar:** 529 arquivos versionáveis, inclusive novos, e 137 artefatos textuais; 116 candidatos classificados pelo explorador como 101 fixtures/exemplos, nove atribuições dinâmicas e seis falsos positivos, sem candidato suspeito não explicado. Incremento de dois documentos e seis logs novos sem candidatos. Heurística sem comparação com segredos reais; não cobre todas as codificações, binários ou histórico Git. Sem abrir User Secrets/manifestos privados. Relatórios privados no diretório `f5-fechamento-20261126`; não é certificação de segurança.
- **Aceites separados via `question`:** solicitante escolheu **Aprovar consolidação** e, depois, **Aceitar F5 localmente**. Somente então F5-01–06 foram marcados e 8.6 concluída. Apply **36/36**; sem alteração de regra, runtime ou UI nesta sessão.
- **Riscos mantidos:** conforme §8.17, nova regressão integrada completa e novo E2E completo dispensados, não aprovados por inferência. Evidências dirigidas reutilizadas; risco transversal de filtros/persistência/auditoria/retomada e de composição completa no navegador permanece. Paridade histórica 1440/390/720 e divergências intencionais CSS próprio versus Tailwind 4.3.5/Lucide 1.77.0 preservadas.
- **Limites e entrega:** relatório por F5-01–06 em `app/backend/ensaios/Fotos.R2/FechamentoFase5.md`, prova de 8.3 em `CoberturaGate83.md` e retomada atualizada. Sem nova operação R2 ou teste SQL/E2E, host Development, alteração de objetos/catálogos/manifestos/credenciais, F6, homologação, publicação, uso real, Sync/Archive, commit, push, PR ou merge. Runtime de publicação e gates operacionais continuam pendentes; F5 local não conclui a v1.

### 8.19 Preparação da entrega F5 — 27/11/2026

- Solicitante pediu commits/PR para `main` e relatou cadastro com foto, visualização, substituição e remoção aprovados com Local/R2, incluindo inspeção do bucket. Evidência manual declarada, não teste do agente ou homologação.
- Base excepcional com quatro commits de suporte ainda ausentes da `main` preservada por nova escolha explícita via `question`; sem reescrever histórico. PR usa template e labels existentes. Merge, Sync/Archive e F6 não autorizados.
- Revisão identificou cancelamento interno dos adaptadores escapando como erro 500. Correções autorizadas separadamente via `question` para R2 e Local: indisponibilidade 503 conforme contrato vigente; cancelamento externo propagado, prazo fixo de 30 s preservado. Local usa relógio injetável exclusivamente para qualificação determinística, mantendo `TimeProvider.System` por padrão. Não há nova DT, alteração de produto, endpoint, migration ou dependência.
- Verificador executou build/backend, domínio **102/102**, aplicação **66/66**, frontend completo **198/198**, produção frontend e scanner; `.tmp/verificacao/20261127-121210-47294/`. Após correções, principal recompilou backend/processador sem avisos/erros e confirmou **102/66**; integração final independente dirigida **41/41**, zero ignorados, `.tmp/verificacao/20261127-122156-54772/`. Falha intermediária 40/41 era assertiva estrita de tipo no teste novo, corrigida sem alterar runtime. Harness recompilado sem restore, zero avisos/erros.
- OpenSpec estrito e progresso **36/36** reconfirmados; auditoria heurística complementar e inspeção dos ensaios sem segredo literal suspeito no recorte. Limites, comandos e histórico em `docs/retomada-fase-5-fotos-privadas.md`. Integração completa/E2E completo não repetidos conforme dispensa; nenhuma operação R2 nova, CI, publicação ou conclusão da v1 inferida.

### 8.20 Fase 5 integrada na main — 27/11/2026

- A Fase 5 já está na `main`. A ponta consultada nesta preparação é `65afee8030ce016220c9c143b81a25cd80f82698` (`65afee8`), de 27/11/2026, mensagem `docs(openspec): sincronizar e arquivar especificações da fase 5`. A consulta confere o histórico Git; não reexecuta testes, aceite, Sync nem publicação.
- O checklist da F1 permanece desmarcado, como na revisão que decidiu não alterá-lo.
- O schema `prototype-first` 1.3.0 permanece instalado em `openspec/schemas/prototype-first/` e selecionado em `openspec/config.yaml`. Esta preparação não cria a change `fase-6-refino-visual` e não executa Propose nem Apply.

### 8.21 Fase 6 aceita exclusivamente no ambiente local — 29/11/2026

- A change `fase-6-refino-visual` registra **48/48 tarefas** concluídas.
  A solicitante confirmou via `question` a passagem manual de teclado da
  versão final e concedeu aceite local contra **F6-01–F6-05**; confirmou
  posteriormente a validação manual do fechamento documental.
- Este registro atualiza o estado da F6: os cinco itens desmarcados na
  tabela de planejamento da seção 8 descrevem a revisão anterior ao Apply,
  não pendências atuais de aceite. Evidências e limites estão em
  `app/docs/validacao-fase-6-refino-visual.md` e
  `docs/retomada-fase-6-refino-visual.md`.
- A observação de sobreposição texto/ícone no painel a 768 px com sidebar
  expandida manualmente permanece conhecida e não corrigida. Inspeções
  limitadas a Chromium e aos estados documentados; não há certificação
  universal de acessibilidade ou de navegadores.
- Aceite local não é integração, homologação, publicação nem conclusão da
  v1. A preparação do PR foi autorizada sem merge; F7 e demais gates
  operacionais/de segurança permanecem inalterados.

## 9. Riscos e verificações futuras

| Item | Situação | Condição de resolução |
| --- | --- | --- |
| Patches, Node e lockfiles | Não bloqueiam este desenho. Bloqueiam código que dependa de compatibilidade ainda não verificada | Seção 2.1, na abertura da implementação. Sem copiar versão de outro repositório |
| Rate limit do registro | A proteção é obrigatória e os parâmetros não foram escolhidos | SDD da F1 define limite, janela, identificação e mecanismo, e a F1 só fecha com essa proteção verificada |
| Oferta gratuita | Topologia definida e nenhum recurso criado | F7 confirma a conta. Se não couber, parar e revisar, sem plano pago automático |
| R2 e binários nativos | F5 aceita localmente com provas em §8.18; filho/TurboJPEG preservados como histórico. F7 implementada localmente com SkiaSharp in-process e pacote win-x64 inspecionado, sem prova Windows/F1 publicada | Comprovar fotos/contrato revisado F5-FT-02/08 na aplicação publicada em 5.6/6.4; sem qualificação Windows separada. Não exigir cgroup/Job Object nem TurboJPEG. Revalidar R2 privado antes de publicar; inspeção estática não prova compatibilidade F1 |
| Codec dentro da API — risco aceito na revisão F7 | Sem teto independente de 256 MiB, kill em 10 s, isolamento de falha/segredos em memória ou garantia de detectar toda corrupção JPEG; falha nativa ou pressão de memória pode indisponibilizar toda a API | Limites de conteúdo/dimensões, uma vaga sem fila, cancelamento cooperativo e erros recuperáveis; sem prometer equivalência com a F5 isolada. Preservar consistência e recuperação duráveis. Compatibilidade/cotas F1 continuam gate sem plano pago automático |
| Serialização por empresa | Trade-off de consistência no início local | Medir só quando houver contexto aprovado. Mudar a granularidade mantendo testes de corrida e índices |
| Sessão com JWT próprio | Toda requisição protegida consulta o SQL | Testes da seção 6.2. Provedor externo de identidade não faz parte da v1 |
| Credencial única | Perda da senha pode bloquear a empresa. O PRD, seção 5.2, deixa a recuperação de senha fora dos fluxos da v1 | Tratar como risco operacional. Não é entrega da F7. Funcionalidade nova exigiria revisão do PRD |
| Retenção | Fotos removidas: mínimo de 30 dias aprovado em DT-30; demais registros sem prazo aprovado. Preservar histórico não autoriza retenção indefinida | Implementar/verificar DT-30 sem apagar ativos/histórico. Produto, privacidade e operação resolvem demais políticas antes de uso real; não estender a exceção de fotos |
| Idempotência e refresh consumido | Limpeza cedo demais duplica comando ou perde a detecção de reúso | Manter o necessário até a política de retenção. Refresh consumido permanece pelo menos até o fim da família |
| Gás em litros | A fórmula aprovada usa litros. Uso real com gás não está validado | Especialista de domínio a designar. Não converter para metro cúbico neste TDD |
| Validação com administrador real | Não realizada | Antes de uso operacional, com as jornadas J-01 a J-05. Mudança de regra volta ao PRD. Não é critério da F5 nem entrega nova da F7 |
| Carga, disponibilidade, backup e recuperação | O PRD não aprova volume, latência, disponibilidade, RPO, RTO nem número de cópias | Não preencher com meta de outro produto. Definir contexto antes de compromisso. Não viram entrega numérica da F7 |
| Limites de texto | Tamanhos ainda dependem de amostras válidas | SDD, sem omitir campo do PRD e sem recusar dado válido em silêncio |
| Schema OpenSpec | `prototype-first` 1.3.0 instalado em `openspec/schemas/prototype-first/` e selecionado em `openspec/config.yaml` desde a F2 | Instalação registrada em `.install.json` em 22/11/2026; validação da CLI na §8.1 em 23/11/2026. A DT-21 deixou de descrever o schema como não instalado. Sync/Archive da change `fase-2-cadastros` ocorreram após autorização expressa no fechamento do PR #3, sem merge |
| Frase do PRD sobre preparação sem Git | O PRD ainda diz que a preparação ocorreu sem repositório | Permanece no PRD. Este TDD não o edita e registra o documento na `main` |

Observabilidade, ensaio de backup, carga e validação com administrador deixam de definir a fase das fotos. Continuam pendências desta seção quando já eram condição anterior a uso real. Não recebem número de RPO, RTO ou percentil.

### 9.1 Decisões que esta revisão encerra

Não ficam em aberto: Signal Forms junto de Signals, standalone e zoneless; fotos obrigatórias da v1 somente na F5, com veículo ainda gravável sem arquivo; unicidade de placa, CPF e CNPJ apenas entre ativos; rate limit obrigatório no registro, com parâmetros na SDD da F1; sessão em memória, HS256, 15 minutos, tolerância de relógio de 30 segundos, sessão absoluta de 8 horas e rotação de 90 dias como procedimento; duas origens e CORS por origem exata; MSTest com SQL Server real; topologia gratuita da seção 6.1, ainda não provisionada; ausência de recuperação de conta nas entregas da F7.

### 9.2 Mapa de rastreabilidade

| Requisitos | Componentes e contratos | Decisões | Verificação | Fase |
| --- | --- | --- | --- | --- |
| RF-01 e RF-02 | Registro, `/api/v1/session` e Identity | DT-05, DT-06, DT-13, DT-18, DT-19 e DT-20 | CA-01: registro, login, logout, reúso e rate limit | F1 |
| RF-03 e RNF-01 e RNF-02 | Tenant, FKs, guarda de escrita e foto privada | DT-06, DT-07, DT-11 e DT-12 | CA-01 e CA-03: empresas A/B, inclusive foto na F5 | F1 e F5 |
| RF-04 e RF-05 | Grupos, planos e snapshots | DT-04, DT-08, DT-10 e DT-13 | CA-02 e CA-12 | F2 a F4 |
| RF-06 e RF-07 | Dados do veículo na F2; foto e disponibilidade | DT-07, DT-10, DT-11 e DT-12 | CA-03 e CA-06. Foto só na F5 | F2 e F5 |
| RF-08 a RF-10 | Pessoas, vínculos e elegibilidade | DT-07, DT-08, DT-09 e DT-10 | CA-04 e CA-06. Unicidade entre ativos | F2 a F4 |
| RF-11, RF-12 e RF-13 | Taxas, dois seguros e vigência de combustível | DT-08, DT-09 e DT-10 | CA-05, CA-08 e CA-12 | F2 a F4 |
| RF-14 e RF-15 | Contratação, revisão e idempotência | DT-08, DT-09, DT-10 e DT-13 | CA-06 e CA-07 | F3 |
| RF-16 | Listas, contrato, demonstrativo e UI | DT-01, DT-02, DT-08 e DT-09 | CA-07 e CA-10 | F3 e F4 |
| RF-17, RF-18 e RN-01 a RN-09 | Devolução e cálculo | DT-08, DT-09, DT-10 e DT-14 | CA-07, CA-08, CA-09 e CA-12 | F3 e F4 |
| RF-19 e RNF-07 | Exclusão lógica, snapshot e final imutável | DT-07, DT-08 e DT-10 | CA-10 e CA-12. Identificador liberado só para identidade nova | F2 a F4 |
| RNF-03 | Lock, índice de aluguel aberto, ETag e idempotência | DT-04, DT-10 e DT-14 | CA-06 e CA-09 | F1 a F4 |
| RNF-04 | Signal Forms, rotas e teclado | DT-01, DT-02 e DT-14 | CA-11 e J-01 a J-05 | F2 a F5 |
| RNF-05 | Auditoria SQL | DT-10 e DT-15 | CA-11, sem segredo no registro | F1 a F5 |
| RNF-06 | Plano de medição sem número inventado | DT-15 e DT-16 | CA-11. Pendência da seção 9 | F7 apenas como não inventar SLO |

### 9.3 Fontes para verificação futura

As decisões de plataforma estão neste arquivo. Os links orientam a verificação da seção 2.1 e da F7; não comprovam instalação, teste executado nem recurso criado.

- [Angular — Signal Forms](https://angular.dev/guide/forms/signals/overview) e [zoneless](https://angular.dev/guide/zoneless).
- [JWT bearer no ASP.NET Core](https://learn.microsoft.com/aspnet/core/security/authentication/configure-jwt-bearer-authentication) e [CORS](https://learn.microsoft.com/aspnet/core/security/cors).
- [EF Core — concorrência](https://learn.microsoft.com/ef/core/saving/concurrency), [transações](https://learn.microsoft.com/ef/core/saving/transactions) e [aplicação de migrations](https://learn.microsoft.com/ef/core/managing-schemas/migrations/applying).
- [MSTest](https://github.com/microsoft/testfx).
- [User Secrets](https://learn.microsoft.com/aspnet/core/security/app-secrets), [configuração no ASP.NET Core](https://learn.microsoft.com/aspnet/core/fundamentals/configuration/) e [App Settings do App Service](https://learn.microsoft.com/azure/app-service/configure-common).
- [Compose](https://docs.docker.com/compose/intro/compose-application-model/) e [SQL Server em container Linux](https://learn.microsoft.com/sql/linux/install-upgrade/quickstart-install-docker).
- [R2 — SDK .NET](https://developers.cloudflare.com/r2/examples/aws/aws-sdk-net/) e [compatibilidade S3](https://developers.cloudflare.com/r2/api/s3/api/).
- [SkiaSharp](https://github.com/mono/SkiaSharp).
- [Planos do App Service](https://learn.microsoft.com/azure/app-service/overview-hosting-plans), [cotas do Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/quotas), [oferta gratuita do Azure SQL](https://learn.microsoft.com/azure/azure-sql/database/free-tier) e [identidade gerenciada com Azure SQL](https://learn.microsoft.com/azure/app-service/tutorial-connect-msi-sql-database).
- [HMAC-SHA-256 e tamanho de chave — RFC 7518, seção 3.2](https://www.rfc-editor.org/rfc/rfc7518#section-3.2).

Revisão desta entrega documental: conferidos os grupos de requisitos do PRD, as quatro decisões de Signal Forms, fase das fotos, unicidade entre ativos e rate limit do registro, a retirada da recuperação de conta das entregas da F6 e a ausência da branch inexistente no cabeçalho. Diagramas não foram renderizados. Não houve teste, build, lint, CI, provisionamento, change OpenSpec, commit ou PR. `AGENTS.md`, `docs/prd.md` e `openspec/config.yaml` não foram alterados. A revisão de 27/11/2026 renumerou as menções prospectivas de publicação para a F7; esse parágrafo permanece o relato da revisão anterior.
