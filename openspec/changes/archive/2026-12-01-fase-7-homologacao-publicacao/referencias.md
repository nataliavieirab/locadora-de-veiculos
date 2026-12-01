# Evidências e comparação — F7

## Registro vigente da escolha de fotos — 29/11/2026

A solicitante aprovou **SkiaSharp sozinho in-process na API**, sem TurboJPEG, filho ou isolamento substituto, aceitando menor rigor JPEG e risco de falha nativa/pressão de memória afetar a API. Na rodada de design confirmou via `question`: SQL contido com principals separados; firewall pelas saídas atuais do app e `/32` temporário do runner; framework-dependent; publicação manual na main; vaga antecipada com 15 s cooperativos. As alternativas históricas abaixo não são pendências vigentes. Design/tasks disponíveis para revisão, sem aprovação integral ou Apply.

Manter JPEG/PNG estáticos, formato/assinatura/MIME, arquivo/saída de 5 MiB, envelope adicional de 64 KiB, 16 milhões de pixels, orientação, reencode sem metadados e uma vaga sem fila. Retirados validação JPEG integral estrita, teto independente de 256 MiB, encerramento forçado em 10 s e contenção da falha do codec. Os 15 s aprovados para leitura/saneamento são cooperativos, não prazo máximo de execução nativa; manter vaga até término real e descartar resultado cancelado antes de preparar/enviar ao R2.

O código da Júlia e o PDF continuam referências, não provas da nova implementação. A comparação “Implementado na Locadora” abaixo continua descrevendo o **código atual Linux/filho/TurboJPEG**, que não foi alterado. Escolha arquitetural não significa que o alvo Windows já exista ou funcione no F1.

Somente proposta, TDD, delta de publicação, novo delta de fotos e análises foram revisados. Plano documental de testes em [analise-in-process.md](analise-in-process.md) e TDD §7.2: substituir futuramente provas do isolamento/TurboJPEG por validações básicas, concorrência e cancelamento cooperativo, mantendo toda a cobertura de R2, autorização, retenção e consistência. Nenhum código de teste, script ou dependência alterado; nenhum teste da aplicação/ensaio Windows executado por esta revisão. Sem Sync, archive, commit, PR, recurso criado ou deploy.

## Levantamento de referência preservado

Levantamento somente leitura em 29/11/2026. Análises disponíveis no repositório foram reutilizadas; não se dispõe aqui de outras análises de conversa além das mensagens recebidas. Não foram executados comandos de build, teste, publicação ou escrita no projeto da Júlia.

## 1. Gate de entrada

- `git fetch origin`; `main...origin/main`: 0/0; base `3c87afecf7ccb09358d469dd328cc0ce157b7b1d`.
- `gh pr view 7`: MERGED em `2026-11-29T23:04:31Z`, mergeCommit igual à base. `statusCheckRollup=[]`, sem evidência de CI remota; não equivale a checks verdes.
- `docs/tdd.md` §8.21, retomada F6 e `app/docs/validacao-fase-6-refino-visual.md`: aceite humano local F6-01–05 e passagem de teclado confirmados; 48/48 checkboxes no archive.
- Specs F6 presentes em `interface/identidade-navegacao`, `interface/visao-geral` e `cadastros/veiculos`. Archive `2026-11-29-fase-6-refino-visual`; nenhuma Change ativa na consulta inicial.
- `openspec validate --all --strict`: 14 aprovadas, zero falhas antes desta Change.
- Logs existentes lidos: `.tmp/verificacao/20261129-162610-163940/e2e.log` (dois testes aprovados) e `20261129-163111-166687/front-build.log` (348,31 kB; build completo). A consolidação F6 registra 28 títulos produtivos aprovados em execuções distintas após correções, não uma primeira suíte verde.
- Limitações aceitas: painel a 768 px expandido manualmente; Chromium/estados observados, sem certificação universal. Não há impedimento demonstrado de F6 para o planejamento F7. F4/5 também integradas pelos PRs #5/#6; isso não prova publicação.

## 2. Fontes e classificação

- **PDF:** `docs/Guia_deploy_LocaCar.pdf`, dez páginas integralmente lidas. Caminho inicialmente indicado na Júlia não existia; solicitante esclareceu que a cópia está na main local e deve integrar a branch F7. SHA-256: `5b948b1b7db7381ce19335834d44cd7573c11ec4e5b6097fda1e03c742d7d011`. Arquivo preservado, sem commit nesta sessão.
- **Código LocaCar:** `/home/natalia/Documents/academia-do-programador/LocaCar-Julia`, somente leitura. “Comprovado no código” significa estrutura/lógica inspecionada, não execução ou sucesso em Azure.
- **Locadora:** código e documentos da base acima. “Implementado” não significa qualificado em Windows.
- **Recomendação/hipótese:** alternativas a discutir, ainda sem teste nem aprovação. Documentação oficial é evidência documental, não prova na assinatura.

## 3. Deploy — guia versus código

**Documentado no PDF (p. 1–4):** Azure SQL gratuito/AutoPause em Brazil South, App Service Windows F1 .NET 10/x64 em Canada Central, SWA Free, R2 privado e GitHub OIDC. Regiões diferentes são escolhas daquele ambiente, não recomendação automática para esta Locadora.

**Comprovado no código LocaCar:**

- `.github/workflows/azure-app-service.yml`: push em main, runner Ubuntu, concurrency sem cancelamento da execução em andamento; restore locked e publish Release `win-x64 --self-contained false`, sem apphost/PDB; operação de banco antes de login/configuração/deploy. Actions backend fixadas por SHA.
- `src/Locadora.Api/Locadora.Api.csproj`: `RuntimeIdentifiers=win-x64`, exclusão de `appsettings.Development.json` no publish desse RID. O workflow não configura explicitamente worker x64 nem cria os recursos: esses passos continuam externos.
- `operacao/banco-producao/Program.cs` e `sql/*.sql`: destino fixo LocaCar, conexão admin/runtime distintas, migrations fora do host, usuário SQL contido, grants transacionais e comparação das permissões efetivas. Reconexões apenas na abertura para SQL 40613 (15/30 s), não replay cego de migration iniciada. Login runtime testado após commit; falha posterior não desfaz migrations.
- `operacao/Configurar-AppService.ps1`: mescla App Settings via ARM, JSON em memória, exceção genérica para não expor configuração; nomes e recurso específicos da LocaCar. Não imprime valores. Não reconfigura a arquitetura do worker.
- `.github/workflows/azure-static-web-apps.yml`: push main e dispatch, build explícito com define e URL HTTPS fixa; upload já compilado `dist/locadora-frontend/browser`, sem API vinculada, sem preview de PR. Actions frontend usam tags, diferentemente do backend.

**Documentado no PDF (p. 5–10):** secrets separados, variável pública da origem, matriz de grants inclusive SELECT só em Auditorias.Id por OUTPUT do EF, App Settings, fallback, resultado relatado de workflows/health/registro. Código de operação confirma a separação/grants; não foi consultado o ambiente Azure da Júlia nem sua CI. O PDF reconhece não ter inspecionado o YAML final e não comprova todos os módulos nem preços atuais.

**Implementado na Locadora:**

- Não há workflows de deploy na `.github/` da base; só template de PR.
- `Program.cs`: migration automática apenas Development, health de processo, sessão SQL e CORS; não há ferramenta equivalente de banco de produção nos caminhos inspecionados.
- `core/configuracao.ts`: `URL_API = http://127.0.0.1:5285` (origem, sem `/api/v1`). Interceptor confere origem exata e caminho `/api/v1/`; não copiar o define da Júlia que já inclui esse prefixo.
- `angular.json`: projeto `frontend`; log final aponta `dist/frontend`. Confirmar a pasta `browser` no pacote futuro, não copiar `dist/locadora-frontend/browser`.
- Configuração real difere: `Cors:Origem` (singular), `Fotos:R2:AccessKey`, `SecretKey` e `BucketPrivadoConfirmado`; não `Cors:Origens:0`, `AccessKeyId` ou `SecretAccessKey`. JWT usa mapa de versões/versão ativa. Copiar o script sem adaptação deixaria configuração incorreta.
- Conexão de runtime é validada como presente, não há prova atual de identidade gerenciada na Azure. DDL/grants devem derivar do schema desta Locadora, incluindo trabalhos de fotos e consultas de proteção histórica; não copiar tabelas da LocaCar.

**Recomendação não aprovada:** reaproveitar o desenho de pacote reproduzível, serialização, OIDC, merge seguro de configuração, migrations separadas e grants mínimos; criar os executáveis/scripts/configurações específicos da Locadora após decisões. Não copiar destinos, SDK/Node, segredos, permissões, URLs nem gatilhos automáticos sem revisão. Planejar teste antes de migrations/deploy e gate humano da primeira publicação; pipeline verde isolado não homologa o produto.

## 4. Fotos — comparação de implementação

### Bibliotecas, processamento e limites

**Comprovado no código LocaCar:**

- Infrastructure referencia SkiaSharp/NativeAssets.Linux.NoDependencies **4.157.0** e AWSSDK.S3 **4.1.2**; os assets Windows vêm da cadeia SkiaSharp, não daquele pacote Linux.
- `SaneadorFoto.cs`: processamento síncrono **in-process**, assinatura/MIME JPEG/PNG, dimensões positivas até 16 milhões de pixels antes do bitmap, PNG com CRC/rejeição APNG, rejeição FrameCount>1, JPEG exige EOI final e sucesso de GetPixels; reencode bitmap novo qualidade 90 sem metadata original.
- Não há transformação baseada em `EncodedOrigin` no saneador lido; não comprova orientação EXIF correta como exige a Locadora. Não há validador TurboJPEG estrito nessa implementação.
- `ContratosFotos.cs`: **5 MiB para corpo completo**, saída **65 MiB**, prazo cooperativo **15 s**, storage **15 s**, uma vaga sem fila. `FotosService` usa CancelAfter e verifica token antes/depois do saneador; isso não é limite de memória por SO nem encerramento preemptivo do decode nativo.
- Limite de saída 65 MiB não é o de 5 MiB da Locadora. Ser bem-sucedido na referência não autoriza elevar limites.

**Implementado na Locadora:**

- SkiaSharp/Linux.NoDependencies **4.157.0**, AWSSDK.S3 **4.1.2.1**, libjpeg-turbo oficial **3.2.1**. Versões centrais e hashes/licenças no README do processador.
- `ProcessadorImagemIsolado.cs`, `Locadora.ProcessadorImagens/Program.cs` e csproj: Linux obrigatório em pai/filho; cgroup v2 memória/swap verificado, handshake antes dos bytes, um slot sem fila, 256 MiB, 10 s, kill da árvore e temporários próprios, ambiente do filho sem segredos SQL/R2. Biblioteca TurboJPEG `.so` e preparação Linux obrigatórias no build.
- `SanitizadorImagem.cs`: valida PNG/JPEG estruturalmente, decode JPEG estrito com warnings fatais antes de Skia, orientação EXIF em oito posições, sRGB/reencode sem metadados; entrada/saída até 5 MiB, corpo HTTP adicional de 64 KiB. README registra caso negativo em que Skia retornou Success indevidamente.
- **Conclusão estática:** trocar apenas RID não torna esse processador Windows. Pai, filho, loader nativo, projeto de empacotamento e testes precisam ser adaptados. Uma API que inicia mas rejeita todos os uploads não atende a F7.

### Armazenamento, autorização e recuperação

**Comprovado no código LocaCar:** `FotosController` autenticado, `If-Match`, `private, no-store`, `nosniff`; serviço revalida veículo na ativação/leitura, gera chave por empresa/GUID, registra pendência e preserva resultado incerto; R2 valida endpoint HTTPS/destino, usa assinatura S3 e sem retries implícitos do SDK. Compensa um item por operação e termina em `FalhaCompensacao` após três falhas; fotos substituídas ficam `Retida`, sem o protocolo de 30 dias da Locadora demonstrado nesse serviço.

**Implementado na Locadora:** `CasosFotos`, `ConsultaFotos`, `ArmazenamentoR2`, `RetomadaFotos`, `GuardaReferenciasFotos` e migrations F5: tenant e sessão revalidados, hash/MIME/tamanho do objeto conferidos, R2 privado declarado, retenção mínima desde remoção imutável, pendências/posse/ack PUT, até dez itens por passagem finita, DELETE seguido de confirmação de ausência, retries duráveis sem encerrar na quinta falha, proteção de ativo/histórico e degradação restrita à foto. Composição local também tem restrições Linux. Essas garantias não podem ser substituídas pelo serviço menor da referência.

**Documentado no PDF (p. 3/8/10):** preservar R2 privado, credencial no servidor e acesso pela API; Windows/x64 teria funcionado com nativos. Não há detalhamento do saneador, corpus de imagens, 65 MiB, cancelamento ou retenção. Portanto o guia não prova a segurança/limites das fotos nem a compatibilidade do processador desta Locadora.

## 5. Compatibilidade e documentação oficial

Consultas documentais nesta sessão, sem acesso à assinatura:

- [App Service: custos](https://learn.microsoft.com/en-us/azure/app-service/overview-manage-costs), Context7: Windows F1 suporta processo x64, mantendo cotas e sem SLA. [Configuração](https://learn.microsoft.com/en-us/azure/app-service/configure-common): worker 64 bits explícito; Always On desligado implica descarregamento após inatividade.
- [Limites Azure](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits#azure-app-service-limits): tabela consultada lista Free com 60 min CPU/dia, 3 min/5 min, armazenamento 1 GB, memória 1.024 MB por plano e banda limitada. A mesma tabela ainda diz arquitetura Free 32-bit: **diverge da documentação específica mais recente que admite x64**. Não ocultar a divergência; gate futuro verifica SKU F1 e processo efetivamente x64 na assinatura, sem concluir incompatibilidade apenas pela tabela.
- [Sandbox Windows Kudu](https://github.com/projectkudu/kudu/wiki/Azure-Web-App-sandbox): documentação histórica (wiki editada em 2023; repositório arquivado) descreve filhos sob quota conjunta e Jobs aninhados permitidos. Fundamenta uma alternativa, **não prova** direitos, limites configuráveis nem execução no F1 atual.
- [SkiaSharp 4.157.0 — packages](https://github.com/mono/SkiaSharp/blob/v4.157.0/documentation/dev/packages.md), Context7 serviu versão solicitada: NativeAssets.Win32 auto-incluído com x64/x86/arm64; pacote Linux é separado. Conferir DLLs selecionadas, PE x64, licenças e carregamento real; presença em NuGet não é smoke test.
- [App Service e SQL com identidade](https://learn.microsoft.com/en-us/azure/app-service/tutorial-connect-msi-sql-database), Context7: principal Entra no banco e autenticação da aplicação são alternativas documentadas. Exemplos genéricos com `db_ddladmin` não atendem a DT-18; não copiá-los. TLS validado e grants mínimos permanecem obrigatórios.

**Hipóteses/recomendações da exploração anterior:** filho Windows com Job Object poderia preservar melhor o F5-FT-08 original; in-process reduz empacotamento, mas compartilha falha nativa e não oferece teto encerrável equivalente. A escolha atual de Skia in-process sem TurboJPEG supera aquela recomendação; nenhuma alternativa foi ensaiada em Windows/F1. Obtenção de nativos, ensaio e recursos dependem de autorização futura, sem reintroduzir isolamento para satisfazer um gate revogado.

## 6. Documentação e specs consultadas

AGENTS.md; PRD integral; TDD (decisões, arquitetura, fotos, segurança, roadmap, F6 e riscos); retomadas/evidências F5/F6 referenciadas; inventário das 14 specs; leitura integral de `frota/fotos-privadas`, `acesso/sessao` e `acesso/isolamento`; tasks F6 arquivadas. A homologação usará também as specs de cadastros, locações e interface do inventário, sem reescrevê-las nesta versão.

Não há nova evidência de build/teste de aplicação, SQL/Azure/R2 real, provisionamento, deploy, aceite F7, commit ou PR nesta investigação.

## 7. Histórico de alternativas — superado pelas escolhas do design

As recomendações preliminares desta seção pertencem à investigação anterior. Para decisões vigentes, consultar o registro inicial e `design.md` (D1–D6): escolhas aprovadas não equivalem a qualificação Windows/F1 ou autorização operacional. Região, worker/runtime reais e inventário de IPs permanecem gates futuros.

### Acesso SQL

- **Identidade gerenciada:** evita senha de runtime e sua rotação, preservando separação de DDL. Exige principal Entra, permissões administrativas para configurá-lo e validação da cadeia SqlClient/identidade e retomada do serverless. O exemplo genérico oficial com roles amplas não é a matriz da Locadora.
- **Usuário SQL contido:** reproduz mais diretamente a estrutura operacional da referência, sem exigir identidade para autenticação SQL. Introduz senha de runtime, rotação e superfície de exposição no provisionamento; tem de ser distinto do principal de migrations, com grants por necessidade real.
- **Recomendação preliminar:** identidade gerenciada se as permissões da assinatura e a qualificação permitirem; usuário contido como alternativa explícita a aprovar, não fallback silencioso. Não é uma recomendação de usar a identidade de deploy para acessar o banco.

### Entrega e rede

- **Gatilho manual inicial:** permite separar merge de código e autorização de alterar Azure/banco; maior passo operacional.
- **Push em main, como LocaCar:** repetível, mas todo merge elegível pode alterar ambiente e migrations; só adotar após autorização explícita e gates adequados. Recomendação preliminar: primeira publicação manual com validações separadas; automação recorrente discutida depois.
- **Firewall SQL:** a opção “permitir serviços Azure” do PDF é ampla, não isolamento de rede da aplicação. Comparar regras delimitadas para origem de migrations e saída do App Service, manutenção dessas regras e viabilidade no F1. Não presumir que identidade gerenciada elimina necessidade de rede/firewall; não adicionar rede privada paga.

Empacotamento framework-dependent versus self-contained, versão/arquitetura do host IIS, região e caminho efetivo de saída da SPA também precisam ser confirmados antes do design definitivo. O `win-x64` aprovado não decide sozinho esses detalhes. Sem obter segredo nem provisionar recursos nesta etapa.
