# Retomada — `fase-6-refino-visual`

## Reconciliação vigente — DT-33, 29/11/2026 — sem Apply

Este registro prevalece sobre as restrições históricas de “somente frontend/sem API” e a precedência visual anterior. Após esclarecimento do significado de JavaScript demonstrativo, a solicitante confirmou via `question` a reconciliação delimitada de nove arquivos: proposal/design/tasks/plano, specs de identidade e visão geral, TDD, README visual e esta retomada. Código da aplicação, HTMLs aprovados, PRD, ferramentas e spec de veículos não participam desta edição.

### Diretriz aprovada

- **Visual:** os 12 HTMLs aprovados são a fonte definitiva de apresentação, responsividade, estados e interações visuais. Figma/PNGs/README visual são apenas origem histórica; não sobrepor nem completar lacunas sem esclarecimento. Preservar logo SVG, componentes Lucide e demais adaptações produtivas já aprovadas.
- **Comportamento real:** não copiar dados fictícios, seletor de revisão, simulação de gravação ou feedback de intenção. Reproduzir sidebar, abas, drawers, navegação, filtros, foco e demais interações aprovadas usando serviços/dados reais; “demonstrativo” não autoriza omitir comportamento.
- **Leitura mínima:** prioridade ao contrato existente. Lacuna concreta de informação necessária ao HTML pode justificar query/projeção simples sobre dados existentes, campo aditivo de resposta ou endpoint de leitura mínimo. Não criar API por conveniência, antecipação ou por dado fictício do protótipo.
- **Antes do código:** registrar superfície/tarefa/requisito, evidência da lacuna, entrada/saída, compatibilidade, empresa resolvida no servidor, origem corrente/histórica e testes no design/spec aplicável. DT-33 é a autorização delimitada de abordagem, não uma aprovação inventada de endpoint específico nem permissão para ultrapassar o bloco.
- **Limites:** sem mudar regra, cálculo, escrita, schema/migration, entidades, sessão/autorização, dependências, infraestrutura ou fluxo de negócio. Preservar privacidade, histórico e camadas. Necessidade fora dos limites exige nova decisão explícita.
- **Verificação condicional no bloco afetado:** com backend alterado, `scripts/verificar.sh --backend` uma vez e `scripts/verificar.sh --integracao --filtro '<classes da consulta/contrato afetado>'`, com SQL real e conexão segura; contrato/dado/ausência, compatibilidade/paginação pertinente, anônimo, isolamento A/B e histórico. Sem backend alterado, nenhuma execução adicional dessas suítes. Proibições genéricas anteriores de backend/testes extras passam a ter essa exceção.

### Estado

- DT-33 registrada no TDD, rastreada a F6-IN-07/F6-VG-03 e às tarefas de dados existentes 3.x/4.3/5.x, com verificação em 3.6/4.6/5.6. Mantidos 36 checkboxes desmarcados e seis blocos.
- Aprovação anterior da SDD preservada como histórico; esta revisão técnica/visual delimitada foi confirmada expressamente via `question`, sem alteração das composições aprovadas ou das regras do PRD.
- Nenhum endpoint novo foi definido/implementado, nenhum teste da aplicação executado e nenhum dado acessado nesta edição documental. `openspec validate fase-6-refino-visual --strict`, `git diff --check`, `git diff --cached --check` e `scripts/verificar.sh --segredos` passaram; log do scanner `.tmp/verificacao/20261129-021523-78851`. Progresso conferido em 0/36, bloco 1, sem diff em `app/` ou nos HTMLs.
- Foi identificado acréscimo concorrente “Kickoff noturno do bloco 1” nesta retomada durante a edição. Seu conteúdo não é evidência desta reconciliação; foi preservado no working tree e deve permanecer fora do commit DT-33, que inclui somente esta seção nova.
- Commit documental anterior de aprovação da SDD: `9c0e1a8`. Reconciliação DT-33 em preparação para commit próprio; hash final no log, sem autorreferência. Sem push, PR, Sync/Archive, merge ou Apply; arquivos locais fora do escopo preservados.
- Próximo passo continua sendo sessão futura de bloco 1, somente após autorização explícita, preflight e snapshot/checagem manual de 1.1–1.6. Não executar Apply nesta reconciliação.

## Resolução pré-Apply — 29/11/2026 — 0/36 tarefas

Este registro prevalece sobre os bloqueios de autocontenção de 28/11 abaixo, que permanecem como histórico. Branch `feat/fase-6-refino-visual`, modelo `openai/gpt-6.1-sol`, variante efetiva não informada. Nenhum Apply, alteração de `app/`, build/Vitest/E2E da aplicação, push ou PR nesta resolução.

### Autorizações e alterações

- Via `question`, após esclarecimento dos arquivos e do motivo: incorporar os SVGs locais nos 12 HTMLs, sem mudar desenhos, conteúdo, aparência ou lógica; remover somente sete espaços residuais nos seis HTMLs novos; reconciliar proposal/design/tasks/plano-prototipos e esta retomada. Commits locais separados autorizados.
- Depois dos resultados apresentados, aprovação integral explícita da SDD via `question`: **“Aprovar SDD, sem Apply”**. Abrange proposal/design/três specs delta/tasks/plano/12 protótipos. Não autoriza iniciar implementação, marcar tarefas, push, PR ou publicar.
- 150 ocorrências de referências a 25 SVGs distintos incorporadas como data URI, inclusive as usadas nos scripts demonstrativos. Mesmos bytes de origem, com conferência por SHA-256; logo (2), ícones e demais arquivos originais preservados, sem remoção ou nova dependência.
- O controle de mostrar senha ainda tem desenho próprio no protótipo. A passagem preserva esse desenho; na aplicação futura ele também deve ser Lucide por F6-IN-08. A logo continua SVG local no produto, sem copiar base64 ou depender de `docs/` em runtime.
- Nenhuma mudança no schema nem nas três specs delta nesta passagem; o contrato de produto não mudou. As 36 tarefas e o próximo bloco 1.1–1.6 permanecem desmarcados.
- As sete remoções de whitespace não eram bloqueio funcional; foram autorizadas como limpeza delimitada. Os outros seis HTMLs conservam espaços preexistentes fora desse escopo. A checagem do diff desta resolução não apresentou erro.

### Evidências efetivamente obtidas

- Preparação determinística temporária em `/tmp/opencode/f6-autocontencao-ob4o73jw/`, fora da aplicação: cópias anteriores, cópias isoladas posteriores e manifesto por recurso/hash. Uma primeira execução parou antes de gravar qualquer HTML por colisão de aliases com SVGs de bytes iguais na prova reversa; ajustada a prova para identidade dos bytes, sem alterar o escopo. A execução final modificou os 12 arquivos e confirmou somente as sete remoções autorizadas.
- Comparação estática normalizada pelo hash dos recursos: apenas substituições de referências e os sete espaços autorizados, sem alteração de conteúdo ou lógica; 28 scripts inline passaram em `node --check`.
- Chromium, HTTP local com diretório isolado contendo apenas os HTMLs posteriores: 88 cenários × 1440/390 px = 176 comparações antes/depois. Textos, controles/valores/atributos selecionados e geometria dos títulos coincidiram. Nenhuma imagem quebrada, overflow horizontal da página ou erro JavaScript observado, sem requisições adicionais de recursos.
- 24 pares de capturas dos estados iniciais (12 HTMLs × duas larguras), com instante fixado e movimento reduzido: os bytes PNG coincidiram em todos. Não se alega comparação de capturas de todos os estados, teclado exaustivo, movimento normal, Firefox/Safari, leitor de tela ou execução real por `file://`.
- Checagem estática dos 12 HTMLs, incluindo referências aninhadas nos SVGs e `url()` do CSS: nenhuma dependência externa de renderização. Links entre telas são navegação, não recursos necessários para renderizar o HTML atual.
- `git diff --check` e `openspec validate fase-6-refino-visual --strict` passaram após o empacotamento e a reconciliação documental. Contagem verificada: 36 tarefas, todas desmarcadas; diff de `app/` vazio.
- `scripts/preflight.sh`, sem `--subir`: passou, SQL Server já em execução/saudável e porta 1433 disponível; um aviso sobre working tree em preparação e arquivos locais preservados. Não houve teste autenticado de SQL nem início de serviço nesta resolução.
- `scripts/verificar.sh --segredos` e `git diff --cached --check` passaram antes do commit de protótipos `38bc4a0`; log `.tmp/verificacao/20261129-015542-69335`. Fonte de dados e arquivos SVG originais preservados.

### Estado e pendências atuais

- **Autocontenção:** resolvida, sem necessidade de dispensa do schema.
- **Protótipos:** aprovação integral anterior preservada, empacotamento posterior expressamente autorizado e conferido.
- **SDD reconciliada:** integralmente aprovada via `question` após esta resolução e seus resultados; não por inferência da autorização de ajustes.
- **Apply:** não autorizado nesta etapa; somente em sessão futura após aprovação da SDD, preflight atualizado e delimitação do bloco 1. Não iniciar por resposta genérica de continuação.
- **Ferramentas:** permanecem as limitações do snapshot e a revisão manual adicional de IDs/diff previstas abaixo; nenhuma correção de ferramentas foi autorizada ou implementada.
- **Git:** commits de preservação `66f303d`, `1e3be2c`, `87d23f6` e reconciliação anterior `86fe993`; empacotamento de protótipos concluído no commit local `38bc4a0`. Registro documental desta resolução/aprovação em preparação para commit próprio; consultar log para o hash final, sem autorreferência. `.cursor/`, `.playwright-mcp/` e logo (1).svg continuam fora, sem exclusão.

### Próxima sessão autorizada

Planejamento pronto para Apply, sem pendência humana de escopo/empacotamento/SDD conhecida neste recorte. A autorização de executar o Apply não foi concedida. Com autorização futura, ler esta seção e o histórico, registrar modelo/variante efetivos, rodar `scripts/preflight.sh` e `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1 --snapshot`, conferindo manualmente IDs 1.1–1.6 e diff de tarefas. Somente então executar `/apply-bloco fase-6-refino-visual 1` em sessão própria; manter testes e critérios de aceite como obrigações futuras.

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
