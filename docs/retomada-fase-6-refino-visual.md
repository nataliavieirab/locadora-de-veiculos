# Retomada — `fase-6-refino-visual`

## Preparação do bloco 1 — 28/11/2026 — sem Apply

- **Change / fase:** `fase-6-refino-visual` / F6, exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`, baseada em `main`. Consulta somente leitura ao remoto confirmou `refs/heads/main` em `65afee8030ce016220c9c143b81a25cd80f82698`, igual à `main` local nesta preparação.
- **Modelo da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. O comando futuro `/apply-bloco` declara `openai/gpt-6.1-sol#high`; registrar o modelo/variante realmente usado na sessão futura.
- **Progresso:** 0/36 tarefas; seis blocos de seis. Nenhum checkbox alterado.
- **Tarefas do próximo bloco:** 1.1 tokens; 1.2 Manrope local; 1.3 primitivos/cabeçalhos/ícones/cards; 1.4 tabela/paginação/drawer/diálogo; 1.5 acessibilidade/movimento reduzido; 1.6 verificação dirigida e build frontend.
- **Implementado neste bloco:** nada na aplicação. Somente preservação Git e reconciliação documental autorizadas; não foi executado Apply.

### Decisões aprovadas na rodada única de `question`

1. Preservar o estado em commits locais separados de protótipos/recursos, planejamento/documentação e ferramentas de Apply. Incluir as alterações existentes de `.opencode/commands/apply-bloco.md` e `scripts/progresso-apply.sh`, registrando limitações, sem corrigi-las nesta etapa. Não incluir `.cursor/`, `.playwright-mcp/` nem a logo alternativa `(1).svg`; não excluir arquivos, fazer push ou PR.
2. Todos os protótipos da change foram aprovados integralmente pela solicitante, inclusive grupos/planos, pessoas/vínculos, preços, aluguéis, contratação/edição e devolução. Aprovação visual não significa teste da aplicação, aceite da F6 ou autorização de Apply.
3. Reconciliar README visual e artefatos da change, registrar aprovações e decisões, criar esta retomada, em commit documental adicional. Sem alterar `app/`, ferramentas ou marcar tarefas.
4. No produto, conservar a logo SVG atual `(2).svg` e substituir ícones por componentes da biblioteca `@lucide/angular` já instalada. A resposta pediu esclarecimento sobre quais SVGs estavam em discussão; não autorizou incorporar recursos nos HTMLs. Foi explicado na conversa que os ícones dos protótipos já usam desenhos Lucide, alguns por arquivos locais. Não editar HTMLs nem presumir dispensa do schema.
5. Revisar o plano de verificações mantendo 36 tarefas/seis blocos: adaptar testes existentes para drawer mobile/queries/títulos e cobertura real de painel/detalhe, sem nova suíte; uma execução de toda a suíte produtiva no bloco 6, excluindo os dois testes históricos de protótipos por título, sem apagá-los; build frontend por bloco com alteração produtiva; teclado manual antes do aceite 6.5.
6. Executar `scripts/preflight.sh --subir` somente para iniciar o SQL Server existente e diagnosticar, sem migration/teste/provisionamento/Apply. Autorização exercida nesta preparação, não presumir autorização permanente para operações de infraestrutura.
7. Painel: tabela da primeira página de abertos no tamanho padrão existente de 20, ordem da API, “Exibindo X de Y” e “Ver todas as locações”, sem novos filtros/ordenação/paginação no painel. Indicadores continuam considerando todas as páginas.

### Verificações efetivamente executadas

- `openspec list --json`: projeto local reconhecido, 0/36 tarefas.
- `openspec status --change fase-6-refino-visual --json`: schema `prototype-first`, cinco artefatos presentes; o estado completo da CLI não avalia aprovação humana nem autocontenção.
- `openspec validate fase-6-refino-visual --strict`: passou no estado preservado e na reconciliação documental, mantendo 0/36 tarefas.
- `scripts/progresso-apply.sh fase-6-refino-visual --json`: 0/36, bloco 1, seis blocos, próxima tarefa 1.1. Execução somente leitura, não autorização de implementação.
- Primeiro `scripts/preflight.sh`: falhou por SQL Server parado e porta 1433 indisponível; SDKs, dependências, Docker, OpenSpec e configuração local de conexão presentes.
- `scripts/preflight.sh --subir`, após autorização: SQL Server iniciado e saudável, porta 1433 disponível; terminou com um aviso de working tree com arquivos locais. Não houve teste autenticado de SQL, migration ou teste da aplicação; “conexão disponível” significa configuração encontrada pelo script.
- Chromium via HTTP local: seis composições, 61 opções de cenário, 1440/768/390/320 px, total de 244 combinações. Sem overflow horizontal da página, imagens quebradas ou erros JavaScript de página observados; h1 presente. Não constitui inspeção visual integral, teste de leitor de tela, Firefox/Safari ou interação exaustiva dos formulários. Um 404 inicial de favicon do servidor não foi erro de script.
- `node --check` por entrada padrão: 28 scripts inline dos 12 HTMLs válidos, sem criar suíte persistente.
- Manrope incorporada: os 12 HTMLs contêm fonte com SHA-256 `3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6`, correspondente ao design; fonte e licença devem ser distribuídas localmente em `app/` na tarefa 1.2, sem baixar pacote novo.
- Documentação oficial Lucide via Context7 consultada: versão 1.77.0 não indexada, portanto retornou documentação atual, não documentação exata dessa versão. Verificação complementar local: pacote instalado 1.77.0, peers Angular `>=17.0.0` compatíveis com Angular 22.3.0 declarado; exports amostrados `LucideCarFront`, `LucideLayers`, `LucideUsers`, `LucideUserRound`, `LucideFileText`, `LucideChevronLeft` e `LucideIcon` presentes. Conferir demais equivalentes ao implementar; não instalar/atualizar biblioteca.
- `bash -n scripts/progresso-apply.sh`: passou.
- Fixture sintética temporária fora da aplicação: `--snapshot/--conferir` aceitaram estado inalterado e checkbox autorizado; rejeitaram checkbox fora do bloco com exit 3. Alteração textual/reordenação/remoção de tarefa autorizada não foram detectadas; `--bloco 0` foi ajustado para 1 com exit 0. Não houve edição das tarefas reais.
- `scripts/verificar.sh --segredos`: passou antes de cada commit de preservação, inclusive sobre o índice preparado. Logs em `.tmp/verificacao/20261128-234700-11238`, `20261128-234712-11358` e `20261128-234712-11404`. Não é auditoria geral de todos os arquivos ignorados.
- `git diff --cached --check`: sete ocorrências de whitespace preexistente nos seis HTMLs novos, preservadas no primeiro commit; nos dois commits seguintes passou. O diff inicial sem índice não verificava o conteúdo dos arquivos então não rastreados. Não declarar todo o estado preservado livre de whitespace.
- Leitura independente por `explorador`: contratos existentes permitem o escopo frontend sem API nova; identificou lacunas do plano E2E reconciliadas. O `verificador` fez somente inspeção das ferramentas; não executou comandos por restrição do próprio subagente. As fixtures foram executadas pelo agente principal, não por verificação independente.

### Dependências e encaminhamento por bloco

- **Pré-requisito F5:** F5-01–06 aceitos localmente no TDD e integrada/arquivada em `main`; não reabrir provas remotas nem usar R2 nesta fase. Persistem limites operacionais de F5/F7 sem bloquear o refinamento local.
- **Bloco 1:** reaproveitar Manrope incorporada com licença, recursos de marca e Lucide existentes; definir primitivos compartilhados sem refatoração geral ou pacote novo. Evitar executar `--front` sem include quando nenhum spec precisar mudar; nesse caso registrar condição e executar o build frontend.
- **Bloco 2:** shell atual não possui as interações novas. Implementar memória de username/preferência, coordenação de sobreposições, query reativa e drawer real, não copiar JavaScript demonstrativo. “Query existente” no texto anterior significava filtro/aba já suportado no contrato, não integração já implementada no roteamento. Specs e E2E atuais exigem adaptação estrutural de navegação, não somente nomes.
- **Bloco 3:** coleta completa com detecção de falta de progresso/falha parcial; associação entre placa, veículo e grupo; fuso São Paulo. Não reutilizar helper que encerra em página vazia como prova automática de completude. Sem snapshot transacional prometido entre GETs, sem endpoint novo. Implementar o resumo de tabela aprovado.
- **Bloco 4:** rota nova protegida `/veiculos/:id`, leitura/foto privada e ciclo de vida de object URLs; preservar drawer/upload/ETag/gates e ausência de foto válida. Há DLL local do processador de imagens, mas isso não comprova execução E2E de foto.
- **Bloco 5:** paridade integral dos seis HTMLs aprovados, incluindo abas/estados e ações, sem mudar regras. Não converter exemplos demonstrativos em dados/validação produtivos.
- **Bloco 6:** `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'` seleciona a suíte produtiva; registrar títulos/quantidades realmente executados e limitações. O teste histórico F5 referencia uma change ativa já arquivada: fica excluído, não apagado/corrigido incidentalmente. Vitest e E2E cobrem somente ações efetivamente exercitadas. Sem passagem manual por teclado, não concluir 6.5.
- Cada bloco termina em sessão própria com atualização desta retomada. Se o bloco exceder a capacidade da sessão, delimitar divisão antes de implementar, sem marcar tarefas parciais nem avançar para outro bloco.

### Pendências anteriores à liberação do Apply

1. **Autocontenção dos protótipos:** os HTMLs aprovados ainda dependem da logo em `docs/`, de `prototypes/icons/*.svg` e de `assets/mostrar-senha.svg`. Isso funciona como conjunto local, mas não atende ao arquivo único exigido pelo schema. A CLI estrita não detecta essa divergência. A usuária não autorizou incorporar os recursos; não alterar HTMLs/schema nem considerar esse ponto aprovado por inferência. A logo deve permanecer SVG e os ícones do produto devem continuar vindo de Lucide, qualquer que seja a decisão futura sobre empacotamento dos protótipos.
2. **Aprovação da SDD reconciliada e autorização futura de Apply:** ainda não obtidas. Aprovação de todos os protótipos e revisão do plano de verificações não substituem esses gates.

### Riscos e limitações não resolvidos por implementação nesta preparação

- Snapshot confere principalmente checkboxes, não integridade completa de tarefas. Revisar também o diff real de `tasks.md`, conferir explicitamente IDs 1.1–1.6 no bloco 1 e não confiar em número inválido ajustado. Não corrigir as ferramentas neste escopo.
- Sete ocorrências de whitespace nos HTMLs originais foram preservadas para não modificar os arquivos aprovados sem autorização; eventual normalização fica para mudança delimitada.
- Preflight futuro continua obrigatório: ambiente pode mudar após esta sessão. Não foram executados build, Vitest, E2E da aplicação nem testes SQL/R2.
- Browsers/teclado/leitor de tela: inspeção de protótipos nesta preparação somente em Chromium; não alegar cobertura multiplataforma ou aceite acessível completo.
- `.cursor/`, `.playwright-mcp/` e logo `(1).svg` permanecem locais fora dos commits; arquivos não descartados. Capturas/logs criados pela ferramenta nesta inspeção também permanecem fora.

### Estado real ao redigir

- `66f303d` — `docs(prototipos): preservar refinamentos visuais aprovados da F6`.
- `1e3be2c` — `docs(fase-6): preservar artefatos do Propose antes do Apply`.
- `87d23f6` — `chore(apply): preservar execução e conferência por bloco`.
- Reconciliação documental autorizada: em preparação para commit separado neste registro; consultar o log para seu hash final, sem criar autorreferência de hash.
- Sem push, PR, Sync, Archive, merge, implementação ou aceite da F6. SQL Server existente iniciado com autorização.

## Como retomar

1. Ler `AGENTS.md`, este arquivo e os artefatos reconciliados; resolver os dois gates acima por `question`, sem presumir autorização.
2. Em sessão futura autorizada, registrar modelo/variante efetivos e rodar `scripts/preflight.sh`.
3. Rodar `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1 --snapshot` e conferir manualmente IDs 1.1–1.6 e diff de tarefas.
4. Executar `/apply-bloco fase-6-refino-visual 1` somente após aprovação da SDD e autorização explícita de Apply. Não iniciar outro bloco na mesma sessão.
