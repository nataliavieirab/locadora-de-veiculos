# Revisão de entrega por PR — F7, blocos 1–4

Data: 30/11/2026. Branch `feat/fase-7-homologacao-publicacao`, base
`main` em `3c87afecf7ccb09358d469dd328cc0ce157b7b1d` na consulta inicial.
Escopo: preparar entrega parcial, não publicar ou homologar a aplicação.

## Escopo e rastreabilidade

- **24/36 tarefas:** 1.1–4.6 marcadas, incluindo 3.2/4.5; todas 5.x/6.x
  continuam abertas. Nenhum F7-01–05 foi concluído.
- PRD: RF-03/06/19; RNF-01/02/03/05/07 nos recortes de segurança, privacidade,
  consistência, auditoria e histórico. CA-01/03/10/12 apenas nos cenários locais
  documentados, sem aceite integral. Nenhuma RN-01–09 foi alterada.
- TDD: DT-06/17/29/31/34–38; limites e riscos aceitos permanecem explícitos.
- SDD: `openspec/changes/fase-7-homologacao-publicacao/`, tarefas 1.1–4.6,
  deltas F5-FT-02/08 e preparação local de F7-PU-01–07/09/10.
  F7-PU-08, compatibilidade publicada e critérios finais continuam pendentes.
- Qualificação Windows separada retirada por decisão aprovada; não reintroduzida
  como gate. Prova real de fotos permanece em **5.6/6.4**, antes do aceite F7.

## Revisão realizada

- Diff rastreado completo e inventário inicial de **75 arquivos não rastreados**,
  inclusive trabalho preexistente, PDF, dez locks NuGet e artefatos da Change.
  Os dois locks npm preexistentes também foram conferidos.
- Supervisor/testes F5 preservados no histórico: comparação com `HEAD` confirmou
  somente um comentário de enquadramento acrescentado em cada cópia.
- `docs/Guia_deploy_LocaCar.pdf`: dez páginas de texto extraído inspecionadas.
  Inclusão solicitada no planejamento; referência histórica, não fonte normativa
  de comandos/gates. Divergências estão registradas em `referencias.md`.
  A primeira conferência do índice o classificou como texto e recusou espaços
  internos da estrutura PDF; nenhum commit ocorreu nessa tentativa.
  `.gitattributes` passou a tratá-lo como binário, sem alterar bytes/hash.
- Workflows exclusivamente manuais, com guardas main/confirmação/variável externa,
  OIDC limitado ao job remoto, pacote/hash únicos e cleanup obrigatório.
  Template `.github/pull_request_template.md` lido integralmente.
- GitHub consultado somente para metadados, PRs e labels: nenhuma PR existente
  para a branch na consulta inicial; base padrão `main`. Labels disponíveis
  `enhancement` e `documentation` são pertinentes; nenhuma label global criada.
- Corrigidas descrições de estado obsoletas no TDD/análise, sem mudar decisões
  aprovadas ou evidências históricas. PRD, specs principais e archive preservados.
- `app/frontend/scripts/__pycache__/conferir_backend.cpython-310.pyc` preservado
  localmente e excluído da entrega por `.gitignore` no próprio diretório.

## Verificações e evidências anteriores

Resultados históricos conferidos nos logs locais pelo `verificador`, não
reexecutados nesta revisão:

- Bloco 1: build sem avisos/erros, domínio **102/102**, aplicação **66/66**;
  fotos SQL/HTTP **73/73** e E2E **9/9**.
- Bloco 2: build sem avisos/erros; **18** provas de configuração/execução e
  **9** SQL finais distintas, não uma nova execução integral dos 27.
- Bloco 3: frontend **35/35**, build/bundle públicos aprovados, configurador
  sintético **6/6**, pacote inspecionado e descoberta de **14** casos Windows
  sem executá-los.
- Bloco 4 e recorte posterior: firewall controlado **7/7**, publicação
  estrutural/controlada **14/14**, inspetor sintético **6/6** e sintaxe aprovada.
- Comandos, logs e limitações em `validacao-fase-7-bloco-1.md` a
  `validacao-fase-7-bloco-4.md` e `validacao-fase-7-pendencias-3.2-4.5.md`.
  Logs brutos `.tmp/verificacao/` não são arquivos versionados nem CI remoto.

## Verificações desta preparação

- `scripts/preflight.sh`: aprovado, SQL local saudável, um aviso por trabalho
  preexistente; sem iniciar serviços ou acessar recursos remotos.
- `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 2 --json`:
  **24/36**; snapshot renovado para a correção dirigida autorizada do bloco 2.
- `openspec validate fase-7-homologacao-publicacao --strict` e
  `git diff --check`: aprovados antes das correções desta preparação.
- `scripts/verificar.sh --segredos` pelo `verificador`: aprovado,
  `.tmp/verificacao/20261130-112423-20092/`; scanner emite resultado no terminal,
  sem arquivo de log para essa etapa.
- Varredura ampliada pelo principal: **102 arquivos textuais** e bytes dos dois
  binários iniciais, sem correspondência a valores sensíveis conhecidos de
  `.env`/ambiente ou padrões de chave privada, token GitHub, chave AWS, JWT literal
  e segredo Azure. Sem espaços finais nos textos.
- Dez locks NuGet com pins diretos/hashes e dois pares npm coerentes. A primeira
  tentativa do conferidor auxiliar interpretou grafo RID incremental como grafo
  completo; corrigida a conferência para herdar o TFM base, sem alterar locks.
  Isso não verifica conteúdo remoto nem substitui restore locked-mode.

## Achados e correção autorizada

A revisão estática encontrou duas lacunas em `MatrizPermissoes.ValidarAsync`:
impersonação de usuário específico não era coberta por `IMPERSONATE ANY USER`;
grants em views/procedures não eram cobertos pelo inventário exclusivo de tabelas.
A solicitante autorizou via `question` corrigir ambas, acrescentar provas SQL
locais novas/afetadas e atualizar evidências, exclusivamente no bloco 2.
Correção e resultados registrados antes da autorização de commits:

- Corrigida a validação, sem novos grants: inventário prévio de usuários/schemas/
  objetos e conferência efetiva sob runtime, inclusive permissões por coluna.
  Metadados exigidos pela guarda de fotos preservados.
- **12 casos regressivos novos:** dois de impersonação, cinco de acesso indireto
  (view, coluna de view, procedure e funções), quatro de grants em schema alheio
  e um de propriedade de schema. As provas demonstram os caminhos SQL efetivos,
  verificam recusa do validador e limpam os recursos/contextos sintéticos.
- `scripts/verificar.sh --integracao --filtro
  'FullyQualifiedName~ValidadorRecusa|FullyQualifiedName~MatrizEfetivaRepetida'`
  pelo `verificador`: **14/14 aprovados**, zero falhos/ignorados, com build dos
  projetos necessários sem avisos/erros. Doze casos novos e dois existentes
  afetados pelo validador, não reexecução de toda a manutenção ou da aplicação.
  Log `.tmp/verificacao/20261130-113101-24617/backend-integracao.log`.
- `scripts/verificar.sh --segredos` após a correção: aprovado pelo `verificador`,
  `.tmp/verificacao/20261130-113146-25358/`, resultado apenas no terminal.
- `git diff --check`, OpenSpec strict e conferência do snapshot do bloco 2:
  aprovados após a correção, **24/36**, sem checkbox alterado.

## Limites e estado operacional

Scanner por padrões/valores conhecidos não é auditoria exaustiva. A inspeção do
PDF cobre texto extraído, não anexos/objetos ocultos. `actionlint` ausente, sem
instalação; parsing e testes locais não comprovam Actions, resolução de tags,
nativos Windows, federação/RBAC, firewall, SQL contido real ou SWA.

Sem Actions, Azure/R2, blocos 5/6, Sync/Archive ou merge. Após a apresentação
dos resultados, a solicitante autorizou via `question` somente os commits locais
focados, incluindo trabalho preexistente revisado e o PDF. Push e abertura do PR
continuam dependentes de autorizações próprias posteriores.
PR Ready for review significa revisão de código, não publicação,
homologação, aceite F7 ou autorização de uso real.
