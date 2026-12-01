# Tasks

**Revisão aprovada em 01/12/2026 — encerramento reduzido do TCC.**
**Progresso revisado: 33/33**, incluindo duas entregas documentais concluídas,
não três ensaios dispensados nem os critérios antigos de homologação integral.
Das 36 tarefas originais, 31 estavam comprovadas. As tarefas originais 6.1,
6.2 e 6.4 foram retiradas do escopo restante, **não aprovadas**: seus enunciados
e lacunas permanecem abaixo sem checkbox. O checklist revisado contém 33
tarefas; 6.5/6.6 são entregas documentais com critérios novos e explícitos.
O contador revisado não significa 36 verificações executadas nem homologação
integral de F7/v1. Sem novas provas publicadas ou R2, código ou operação remota.
**Arquivo local em 01/12/2026:** deltas sincronizados nas specs principais;
validação estrita das 15 specs aprovada, sem commit/push/PR/merge.
Os registros datados abaixo são históricos; esta revisão prevalece sobre seus
gates de homologação integral. Aceite e dispensas em
`app/docs/validacao-fase-7-bloco-6.md`, seção de encerramento reduzido.

**Retomada do bloco 6: 31/36.** 6.3 comprovada pela combinação de
negativos na aplicação publicada com combustível vigente e das
evidências publicadas e locais de cálculo e consistência. A correção
local de 6.4 foi verificada, mas não conclui a homologação de fotos.
Ver `app/docs/validacao-fase-7-bloco-6.md`.

**Atualização do bloco 5: 30/36.** A tarefa 5.6 foi demonstrada no ambiente
publicado no mesmo SHA dos runs de 5.4/5.5 mais recentes. As evidências,
incluindo a limitação do GET direto no S3 e a confirmação do painel R2,
estão em `app/docs/validacao-fase-7-bloco-5.md`. Bloco 6 não iniciado.

**Atualização do bloco 5: 29/36.** A tarefa 5.5 foi verificada no run
`46554622117`, com backend `46553970661` no mesmo SHA e validação na URL
pública. Evidências em `app/docs/validacao-fase-7-bloco-5.md`. 5.6 e bloco 6
continuam abertos. Os estados anteriores abaixo são históricos.

**Atualização do bloco 5: 28/36.** A tarefa 5.4 foi verificada no run
`46540223516`; evidências em `app/docs/validacao-fase-7-bloco-5.md`. 5.5–5.6 e
bloco 6 continuam abertos. Os estados anteriores abaixo são históricos.

**Atualização de 30/11/2026 — bloco 5 parcial: 25/36.** Somente 5.1 concluída
por consulta Azure/GitHub e evidências manuais R2 atribuídas à solicitante;
`app/docs/validacao-fase-7-bloco-5.md`. 5.2–5.6 e bloco 6 abertos.
O registro de 24/36 abaixo descreve a entrega anterior dos blocos 1–4.

**Execução parcial: 24/36 tarefas marcadas; consultar retomada e evidências.** Em 30/11/2026, a solicitante aprovou retirar a qualificação Windows separada e verificar fotos na aplicação publicada (5.6/6.4), aceitando descobrir incompatibilidades somente após deploy. A revisão documental não concluiu tarefas por si só; 3.2/4.5 foram posteriormente implementadas/verificadas no recorte autorizado, conforme `app/docs/validacao-fase-7-pendencias-3.2-4.5.md`. Não autoriza aquisição de dependências, Azure/R2 remoto, commit, push, PR, merge ou dispatch. As seções 1–6 correspondem a blocos de no máximo seis tarefas; não executar outro bloco na mesma sessão.

Diretrizes transversais:
- Antes de cada bloco autorizado: ler retomada, conferir branch/alterações e executar `scripts/preflight.sh` sem `--subir` e `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco <n> --snapshot`. `--subir` somente com autorização. Registrar modelo/variante e encerrar cada bloco com retomada conforme AGENTS.
- Aplicação, testes, scripts/configurações de aplicação em `app/`; somente entradas de workflows em `.github/workflows/` e ferramentas gerais/documentação nos locais de governança. Não tocar Júlia, PRD, archive F5 ou specs principais antes do Sync autorizado.
- Cada bloco incorpora seus testes/documentação. Build uma vez por bloco que altere backend; integração com filtro e SQL Server real, sem repetir verdes sem mudança. Usar `--sem-build` quando o build já cobrir os projetos necessários. Sem `--tudo` por rotina.
- `scripts/verificar.sh --segredos`, `git diff --check` e conferência do progresso no fechamento; segredos via ambiente/user-secrets, nunca em argumentos, exemplos ou arquivos versionados. Logs de ensaio remoto são privados/sanitizados.
- `prototypes/EXEMPT.md`: nenhuma tela nova, nenhuma tarefa de paridade de protótipo. Preservar interface/objetivos E2E da F6.
- Blocos 1–4 são implementação/verificação sem recurso Azure. Blocos 5–6 exigem autorizações operacionais separadas; não tentar executá-los como consequência de um “Apply” genérico.

## 1. Fotos in-process e regressão local

DT-29/31/38; F5-FT-02/08 revisados, preservando F5-FT-01/03–07/09–10, RF-03/06/19 e CA-01/03/10/12. Sem R2 remoto.

- [x] 1.1 Reorganizar as referências de projetos/pacotes/composição para retirar o filho, protocolo e preparação TurboJPEG do alvo executável, preservando assets Skia Linux para testes locais e documentação histórica; verificar inventário da solution, referências e ausência de dependência de `.native-fotos` nos alvos mantidos, sem remover material de retenção/R2.
- [x] 1.2 Implementar o saneador SkiaSharp na Infrastructure pela porta existente, com JPEG/PNG estáticos, assinatura/MIME, 5 MiB entrada/saída, 16 milhões de pixels antes de buffers, orientação e reencode sem metadados; adaptar testes de processamento de PNG/alpha, EXIF e limites, verificando fixtures de saída e caracterização explícita do JPEG historicamente aceito pelo Skia.
- [x] 1.3 Integrar posse única por processo antes da leitura integral do multipart, sem fila/dupla aquisição, e 15 s cooperativos ligados à requisição; acrescentar testes determinísticos de ocupado sem leitura integral, timeout/cancelamento observado, resultado descartado antes de storage e vaga retida até término real, sem teste de kill ou teto exclusivo de memória.
- [x] 1.4 Ajustar composition root e harnesses locais/HTTP/E2E que configuravam `Fotos:Processador:*`, mantendo storage local Linux, e executar `scripts/verificar.sh --backend` uma vez; verificar testes dirigidos do processador com nativos reais e ausência de dependência de cgroup, sem alterar contratos visuais ou esconder testes obrigatórios com skip.
- [x] 1.5 Executar regressão SQL/HTTP por `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Modulos.Fotos' --sem-build` após o build e E2E de foto por `scripts/verificar.sh --e2e --grep 'frota sem foto|cadastro com foto|gate CA-01|foto privada|foto:'`; comprovar tenant, ETag, aluguel, resultado parcial/incerto, retenção e recuperação com storage local, sem apresentar isso como prova R2/Windows.
- [x] 1.6 Atualizar documentação da aplicação/retomada com cenários realmente executados, garantias retiradas e pendências, verificar scanner/diff e `--conferir` do bloco; concluir só com evidências das tarefas 1.1–1.5, sem marcar F7-01–05.

## 2. Operação SQL e privilégios

DT-34; F7-PU-02/03/04/07. Ferramenta em `app/backend/operacao/banco-producao/`; testes em catálogo sintético local, sem alteração de banco Azure.

- [x] 2.1 Criar a ferramenta console pequena de manutenção, reaproveitando Infrastructure/EF, com validação de destino/TLS, credenciais runtime/manutenção distintas, leitura segura de ambiente e falhas sanitizadas; escrever testes de configuração/destino/saída que provem ausência de segredo e rejeição de alvo não autorizado.
- [x] 2.2 Implementar aplicação das migrations existentes fora do runtime e criação idempotente do usuário SQL contido, sem rotação silenciosa, com retry somente de abertura 40613; verificar cenários de repetição/estado parcial e que falha após migration não dispara downgrade nem replay automático de migration iniciada.
- [x] 2.3 Materializar grants por tabelas/colunas do schema real, incluindo retorno de auditoria, lock de Empresa e VIEW DEFINITION exigido pela guarda, sem roles amplas nem DELETE físico de catálogo/contratos; verificar matriz explícita e testes de privilégios efetivos em SQL real com principal sintético restrito.
- [x] 2.4 Acrescentar provas SQL de negócio permitido, DDL/escrita histórica negados, auditoria/lock funcionais e guarda de referências visível/bloqueada sem metadados; executar sob principal restrito/impersonação em banco descartável, sem habilitar configurações globais de servidor ou usar administrador como prova do runtime. Autenticação contida efetiva no Azure fica no bloco 5.
- [x] 2.5 Executar uma vez `scripts/verificar.sh --backend` e integração SQL com `--filtro` limitado às classes de manutenção/permissões e guarda afetadas, usando `--sem-build` depois; registrar quantidades/negações reais e conferir que o host Production não inicia migrations.
- [x] 2.6 Documentar uso seguro, matriz/grants, senha/rotação, destino, retry e estado parcial, relacionando a DT-34 e F7-PU-02/03/04/07; verificar scanner/diff, progresso e retomada, sem criar usuário real nem conceder permissão remota.

## 3. Pacotes e configuração da aplicação

DT-06/17/36; F7-PU-01/04/05/06. Sem Azure, sem obtenção de segredo.

- [x] 3.1 Preparar restore/publish reproduzível Release win-x64 framework-dependent sem apphost, lockfiles NuGet aplicáveis e exclusões de publicação; verificar pacote contém web.config/nativos necessários e não contém Development, PDB, runtime embarcado, filho, TurboJPEG ou configuração privada.
- [x] 3.2 Reconciliar o roteiro/documentação do pacote com a retirada aprovada da qualificação Windows separada: manter inspeção de presença/arquitetura dos nativos e provas locais existentes, explicitar upload/leitura JPEG/PNG na aplicação publicada em 5.6 e negativos/limites/privacidade em 6.4; registrar risco aceito e ausência de execução Windows prévia, sem exigir dispatch separado ou ensaio de nativo ausente. Não substituir integrações SQL por mock nem declarar compatibilidade real antes das evidências publicadas.
- [x] 3.3 Tornar a origem pública da API substituível no build frontend, preservando contrato sem `/api/v1`, origem exata do interceptor e configuração local; fixar Node 24.21.0 em arquivo da aplicação e testar URL HTTPS produtiva, prefixo único, destinos externos sem bearer e ausência de fallback localhost em build de produção.
- [x] 3.4 Adicionar configuração SWA de fallback somente SPA/exclusões e confirmar saída `dist/frontend/browser`; executar Vitest apenas dos specs de configuração/interceptor alterados e uma vez `scripts/verificar.sh --front-build`, inspecionando bundle/fallback/arquivos e ausência de segredos.
- [x] 3.5 Criar script de configuração App Service em `app/backend/operacao/` para mesclar as chaves reais da Locadora sem imprimir valores, mantendo JWT/mapa/CORS/R2 e runtime SQL; testar composição/validação/redação de erros com valores sintéticos e transporte de teste sem chamada ARM, incluindo ausência de configuração antiga do filho.
- [x] 3.6 Consolidar inventário do pacote, execução Windows efetiva ou gate ainda pendente, testes e mapa público/privado em documentação de `app/`; verificar scanner/diff e retomada. Revisão de 30/11/2026: a ausência de qualificação Windows separada não impede o primeiro deploy; compatibilidade real permanece não comprovada até 5.6/6.4. Reconciliar os registros anteriores em 3.2 sem apagar as evidências históricas.

## 4. Workflows manuais e testes sem publicação

DT-35/37; F7-PU-04/07/09/10. Código de scripts em `app/`; YAML de entrada em `.github/workflows/`. Não executar etapas remotas neste bloco.

- [x] 4.1 Criar o fluxo manual backend com fase de qualificação Windows/pacote antes de SQL e gates main/OIDC/serialização, sem push trigger; verificar estrutura, filtros e guardas sem secrets, e que falha de qualificação impede qualquer etapa Azure/SQL. Modo de qualificação isolada não recebe permissão/segredo remoto. Registro da entrega original: a retirada posterior do teste Windows obrigatório será implementada/verificada em 4.5; este checkbox não comprova essa adaptação.
- [x] 4.2 Implementar script de firewall temporário: descoberta/validação IPv4 do runner, nome exclusivo /32, confirmação e cleanup apenas da regra própria; escrever testes com transporte controlado de sucesso/falha/interrupção/cleanup negado e provar que não se cria regra geral nem se apagam regras alheias.
- [x] 4.3 Integrar no fluxo backend OIDC, regra temporária, manutenção SQL, cleanup verificado, mescla de App Settings e deploy do mesmo pacote; verificar dependências/condições `always`, falha do cleanup e estado parcial em testes estruturais/controlados sem executar Azure, sem imprimir payload de configurações.
- [x] 4.4 Criar fluxo manual frontend com Node fixado, npm ci/build da origem pública e upload de saída já compilada ao SWA sem API vinculada; verificar guarda main, ausência de push/previews e dependência operacional de backend compatível aprovado, sem usar token real.
- [x] 4.5 Adequar o workflow e seus testes/documentação para não exigir qualificação Windows separada, preservando build/inspeção e transferência do mesmo pacote, gates main/OIDC/autorização, serialização e cleanup. Executar validações de sintaxe e testes locais dos scripts/workflows com ferramentas disponíveis/autorizadas; distinguir validação estática de execução, sem instalar ferramenta ou acionar Actions sem autorização. A prova real de fotos fica em 5.6/6.4, não neste checkbox.
- [x] 4.6 Documentar roteiro de operação, RBAC mínimo para app/firewall, allowlist de saída, secrets por nome, primeira publicação, cleanup manual e rollback compatível; verificar scanner/diff, integridade das dependências e progresso/retomada. Revisão de 30/11/2026: primeiro deploy depende das verificações locais dos blocos 1–4 e gates operacionais, não de qualificação Windows separada. Aceite F7 continua dependente das fotos na aplicação publicada; adequar roteiro em 4.5.

## 5. Gates operacionais e primeira publicação — bloqueado por autorização separada

DT-16/34–37; F7-01–04, F7-PU-01–07/09/10. Requer código/workflows integrados por PR autorizado; não criar recurso, inserir secret ou fazer dispatch nesta sessão de planejamento.

- [x] 5.1 Após autorização específica de consulta da conta, confirmar oferta Windows F1/x64/.NET10, SWA Free, SQL gratuito/AutoPause e condições Azure/R2/GitHub, sem criar recurso; registrar data/limites/região e decisão de parar se não couber, sem assumir gratuidade ilimitada ou usar plano pago.
- [x] 5.2 Obter autorização operacional explícita e criar/configurar manualmente somente os recursos elegíveis e necessários, com nomes/regiões aprovados; verificar inventário real, SKU/worker x64, SQL `useFreeLimit=true`/`AutoPause`, nunca `BillOverUsage`, sem serviço adicional ou cópia de dados pessoais locais.
- [x] 5.3 Configurar federação OIDC main/permissões de controle restritas, IPs de saída atuais no firewall e secrets fora de Git/chat, confirmando R2 privado e destino autorizado; verificar escopos, ausência de regra geral Azure e ausência de credencial de migrations no runtime, sem publicar valores nas evidências.
- [x] 5.4 Após autorização de dispatch, executar backend manual na main: build/inspeção do pacote, manutenção/grants/login contido runtime, cleanup, App Settings e deploy, sem exigir qualificação Windows separada; verificar SHA/pacote, permissões SQL reais, regra temporária removida e health finito, interrompendo em falha sem downgrade/replay cego.
- [x] 5.5 Após backend confirmado e autorização de dispatch, publicar frontend compatível no SWA Free; verificar URL pública, assets e abertura direta/recarga de rotas, API HTTPS correta sem cookie/proxy e ausência de localhost/segredos no bundle distribuído.
- [x] 5.6 Executar smoke finito de registro/login, CORS/preflight/ETag, sessão SQL, upload e leitura autorizada de JPEG/PNG sintéticos saneados na aplicação publicada, comprovando carregamento real do processador Windows, e negações anônimo/A/B/direto ao R2 com dados sintéticos próprios, sob autorização delimitada; registrar versão/ambiente/resultados/parcialidades em evidências e retomada, sem usar health como homologação nem modificar objetos antigos protegidos. Falha de fotos bloqueia conclusão do smoke e aceite F7; não provocar ausência de nativos ou crash/OOM no serviço.

## 6. Evidências existentes e encerramento reduzido do TCC

F7-05; RF-01–19, RN-01–09, RNF-01–07, J-01–05 e CA-01–12 continuam
rastreáveis, sem declaração de homologação integral. Bloco 5 e 6.3 comprovados;
solicitante aprovou via `question` a dispensa de novas homologações e o aceite
restrito ao TCC. Os critérios atuais são F7-PU-06/08 revisados.

- [x] 6.3 Homologar J-04 e CA-08/09/12 com cálculos, caução separada, combustível, atraso, inválidos e repetição/resultado incerto; comprovar final preservado e veículo liberado atomicamente, registrando mecanismos de teste reais e sem confundir injeção local com falha do provedor.
- [x] 6.5 Consolidar documentalmente requisito/cenário/versão/ambiente/evidência para F7-01–05 e CA-01–12, identificando cobertura parcial, não executados e dispensas aprovadas de 6.1/6.2/6.4; conferir rastreabilidade e preservar riscos do codec/gates de uso real. Verificação: consolidação final em app/docs/validacao-fase-7-bloco-6.md e validação OpenSpec estrita, sem novos testes.
- [x] 6.6 Registrar aceite humano explícito via question do encerramento reduzido para TCC, não da homologação integral; documentar dispensas e limites no PRD/TDD, evidências e retomada, com scanner, diff e progresso reais antes de Sync/Archive locais autorizados. Não declarar F7/v1 integralmente homologadas nem uso operacional autorizado.

### Tarefas originais retiradas — não executadas integralmente, não aprovadas

Preservação dos enunciados para auditoria da redução, sem participação no
checklist revisado. Dispensa apenas do trabalho adicional: os cenários já
executados continuam válidos nas evidências, sem criar cobertura nova.

- **6.1 original:** Homologar J-01/J-02, CA-01–05 e CA-11 na superfície publicada: acesso, preparação/cadastros, negativos, bloqueios, duas empresas, teclado/foco e erros; registrar por cenário ações realmente atingidas e limitações, usando dados sintéticos e limites reais de registro/login sem relaxá-los no ambiente publicado.
  **Retirado:** conclusão do percurso de cadastro/data por teclado e inspeção da auditoria publicada. Evidências parciais preservadas nas seções 6.1 e complemento do lote substituto.
- **6.2 original:** Homologar J-03 e CA-06/07 com criação/edição, preços mantidos/novos, estimativas e tentativa concorrente de locação sob principal SQL restrito; comprovar uma única locação aberta e consistência, sem teste de carga nem alterar relógio/valores produtivos para fabricar prova.
  **Retirado:** conferência publicada restante de todos os campos e rótulos estimativa/total final da listagem e reprodução publicada dos exemplos exatos locais. Corrida 201/409, preços e contratação já comprovados não são repetidos.
- **6.4 original:** Homologar J-05 e CA-10/12 com ocultação e histórico após alterações/exclusões permitidas; na aplicação publicada, validar foto opcional/privada, saneamento JPEG/PNG, negativos de formato/MIME e limites conforme F5-FT revisados, sem ensaio destrutivo. Verificar recuperação/retenção com relógio controlado no harness para os 30 dias e R2 somente em chaves sintéticas novas autorizadas, distinguindo provas do harness das publicadas, sem esperar prazo real nem tocar os cinco objetos antigos. Registrar falhas/limitações e impedir aceite F7 sem as evidências de fotos; não exigir qualificação Windows separada.
  **Retirado:** negativos de formato/MIME e limites publicados, recuperação/retenção/expurgo reais R2. Smoke 5.6 e provas locais de 30 dias permanecem com seus limites; os cinco objetos antigos não são tocados.

**Critérios substituídos:** 6.5 original exigia ausência de lacunas; agora exige
registrá-las fielmente. 6.6 original exigia aceite de homologação F7 integral;
agora exige aceite documental restrito ao TCC. Não se declara cumprimento dos
critérios originais por esta substituição.

## Workflow follow-up

- Antes do bloco 5, preparar PR de código/workflows Ready for review após os gates locais dos blocos 1–4; explicar que publicação e aceite F7 ainda faltam. Ler template, revisar diff, reutilizar labels e pedir autorizações aplicáveis para commit/push/PR/merge; não usar o PR como evidência de homologação.
- Após integração autorizada na main, continuar em sessão/branch de acompanhamento apropriada sem editar main diretamente; preservar rastreabilidade das evidências e tarefas remotas, sem integrar documentação fora de PR.
- No fechamento completo e autorizado, revisar documentação/evidências finais, preparar/atualizar PR conforme o estado real, sincronizar specs e arquivar a Change somente nas etapas autorizadas. Sync/Archive não são checkboxes que possam esconder tarefas de homologação abertas.
- Não excluir branches, reescrever histórico, apagar objetos/bancos ou fazer merge por consequência da conclusão do planejamento.
