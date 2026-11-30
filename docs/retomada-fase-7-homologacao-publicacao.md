# Retomada — `fase-7-homologacao-publicacao`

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
3. 3.2/4.5 foram concluídas localmente no recorte mais recente: revisar a entrega dos blocos 1–4 e preparar autorizações de commit/push/PR/merge. A prova real de fotos fica em 5.6/6.4 antes do aceite F7; não exigir dispatch Windows separado. Não presumir publicação liberada.
4. Executar somente o bloco autorizado; não repetir testes verdes sem alteração nem assumir autorização operacional/remota.
