# Proposal

## Revisão de encerramento — 01/12/2026

**Escopo e aceite reduzidos aprovados via `question`:** encerrar a entrega
implementada e publicada para o TCC, com homologação **parcial** documentada.
Preservar código, dados, deploy e todas as evidências. A decisão substitui
somente o gate de homologação integral desta change, não as regras de negócio,
segurança, retenção ou critérios de produto do PRD.

Retirar as provas adicionais ainda não realizadas de 6.1/6.2/6.4: conclusão
de cadastros/data por teclado e auditoria publicada; campos e rótulos restantes
da listagem; negativos de formato/MIME e limites de fotos publicados; recuperação,
retenção e expurgo reais no R2. Provas locais não passam a ser provas remotas.
6.3 permanece concluída pelas evidências existentes. 6.5 passa a consolidar
resultados **e lacunas dispensadas**; 6.6 registra aceite **restrito ao TCC**,
não homologação integral F7/v1 nem autorização operacional.

F7-PU-06/08 refletem este gate reduzido. Os demais contratos são preservados.
Sincronização e arquivamento locais autorizados após validação documental;
sem novos testes, alterações de código, banco, Azure/R2, deploy ou operação remota.
Justificativa: priorizar a entrega acadêmica já publicada, aceitando a cobertura
limitada explicitada em `app/docs/validacao-fase-7-bloco-6.md`.

**Leitura do histórico:** os estados e exigências de homologação integral abaixo
descrevem o plano anterior e são superados exclusivamente por esta revisão.

**Revisão aprovada em 30/11/2026:** retirada a qualificação Windows separada como pré-requisito de publicação. A compatibilidade real do processamento de fotos será verificada na aplicação publicada, no smoke 5.6 e na homologação 6.4, antes do aceite F7. A solicitante aceitou descobrir incompatibilidades somente nessa etapa. Permanecem inspeção do pacote, testes locais, oferta/runtime/worker x64, privacidade e limites. Não há teste Windows aprovado por esta revisão; código/workflows ainda precisam acompanhar o plano. Os estados abaixo descrevem a rodada original; a execução posterior consta da retomada.

**Estado: planejamento disponível para revisão, sem aprovação integral da Change.** Em 29/11/2026, a solicitante escolheu SkiaSharp sozinho in-process e aceitou a redução de integridade JPEG e o risco de falha nativa/pressão de memória afetar a API. Confirmou via `question` SQL contido, firewall delimitado, pacote framework-dependent, publicação manual na main e admissão antecipada com 15 s cooperativos. `design.md` e `tasks.md` estão redigidos para revisão; nenhuma tarefa executada. Nenhum Apply, deploy ou provisionamento autorizado.

## Why

A F6 está aceita localmente, sincronizada, arquivada e integrada pelo PR #7, mas a publicação e a homologação da v1 continuam pendentes. A API terá como destino aprovado Azure App Service **Windows / win-x64**; é necessário reconciliar esse destino com o processador Linux atual e comprovar a viabilidade da oferta gratuita antes de publicar.

## What Changes

- Atualizar o TDD para Windows / win-x64, mantendo F1 pretendido, condicionado à oferta, runtime, arquitetura efetiva e cotas; sem plano pago automático.
- Planejar entrega reproduzível da API, SPA e migrations, separando identidade de publicação, principal de migrations e principal SQL de runtime sem DDL.
- **Redução explícita de garantias:** adotar SkiaSharp sozinho dentro da API, sem TurboJPEG, executável filho, cgroup, Job Object ou mecanismo substituto de isolamento. Deixam de ser exigidos o teto independente de 256 MiB, encerramento forçado em 10 s, contenção de falha nativa e validação JPEG estrita com warnings fatais. Não é refatoração equivalente à F5.
- Preservar JPEG/PNG estáticos, assinatura/MIME coerentes, arquivo/saída até 5 MiB, envelope adicional de 64 KiB, dimensões positivas até 16 milhões de pixels, orientação e reencode sem metadados. Rejeitar falhas detectadas nas verificações básicas e na decodificação, sem prometer detecção de toda corrupção JPEG.
- Adquirir uma vaga sem fila após autorização e antes de carregar integralmente o multipart, com prazo cooperativo de 15 s para leitura/saneamento. Não liberar a vaga enquanto o trabalho nativo continuar nem preparar/enviar resultado após cancelamento observado; não prometer prazo máximo real ou orçamento exclusivo de memória.
- Usar usuário SQL contido com credencial runtime exclusiva e principal de migrations separado, sem confundir OIDC do deploy com acesso da API ao banco; grants mínimos incluindo visibilidade de metadados para a guarda de fotos.
- Delimitar firewall às saídas atuais do app e `/32` temporário do runner, com cleanup verificado; empacotar API framework-dependent e publicar somente por workflows manuais na main, sem gatilho de push.
- Preservar R2 privado, proxy autenticado, tenant, retenção de 30 dias desde remoção e recuperação durável; requalificar no destino Windows.
- Planejar gates, smoke tests e homologação J-01–J-05 / CA-01–CA-12, incluindo negativos, corridas, falhas parciais, histórico, acessibilidade e fotos.
- Incorporar ao escopo documental da branch `docs/Guia_deploy_LocaCar.pdf`, já presente localmente e lido integralmente, conforme esclarecimento da solicitante. Código da Júlia é referência somente leitura.

## Capabilities

### New Capabilities

- `operacao/publicacao`: entrega e configuração da aplicação na superfície gratuita, separação de privilégios e comportamento seguro diante de incompatibilidade ou falha de publicação.

### Modified Capabilities

- `frota/fotos-privadas`: revisar **F5-FT-02** para validação básica/reencode sem garantia de integridade JPEG estrita e **F5-FT-08** para concorrência/cancelamento cooperativo sem isolamento ou limites preemptivos. Blocos completos no delta da F7; os demais requisitos ficam preservados, especialmente F5-FT-03–07 e 09–10.

As specs principais e o archive F5 não serão reescritos nesta revisão. O delta registra o alvo aprovado para implementação futura; Sync fica para etapa posterior autorizada.

## Impact

- Requisitos: RF-01–19, RNF-01–07, RN-01–09, J-01–05, CA-01–12; sem redução do PRD.
- TDD: revisão de **DT-29/31** e decisões complementares **DT-34–38**, seção 5.5, publicação, testes e riscos, preservando DT-11/12/28/30. Escolhas arquiteturais confirmadas; qualificação técnica e operacional futura. RNF-01/02/03/06 e CA-01/03/10/12 orientam a verificação, sem alteração do PRD ou redução de privacidade, retenção, histórico e consistência.
- Áreas futuras: `app/backend/` (composição, processador, nativos, pacote e operação SQL), `app/frontend/` (origem pública da API e fallback), `app/e2e/`, documentação e entrada dos workflows em `.github/workflows/`. Não criar esses artefatos executáveis nesta proposta.
- Não incluídos: mudança de negócio/UI, recuperação de conta, serviço extra, Linux como destino da API, recursos pagos, credenciais reais, uso operacional autorizado ou homologação presumida.
- Evidências e comparação: [referencias.md](referencias.md). Registro vigente da escolha e plano de testes afetados: [analise-in-process.md](analise-in-process.md), distinguindo a decisão atual da exploração histórica.
- Testes futuros deixam de provar cgroup, kill, teto independente, ambiente do filho ou rejeição JPEG exclusiva de TurboJPEG; continuam provando validações básicas, limites de conteúdo, saneamento, concorrência, erros recuperáveis e todas as proteções de armazenamento/negócio. Nenhum teste é editado, executado ou declarado aprovado por esta revisão.
- **Handoff para revisão:** `design.md` e `tasks.md` registram as escolhas confirmadas e 36 tarefas futuras em seis blocos. Revisão/aprovação integral da Change e autorização de Apply continuam necessárias; criação de recursos, merge, dispatch e homologação dependem de autorizações próprias. Compatibilidade Windows F1 é gate técnico ainda não executado.
