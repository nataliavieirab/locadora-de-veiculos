# Retomada — redesign-vertice

## Sync e Archive para o PR #18 — 07/12/2026

- **Pedido/autorização:** a solicitante informou ter revisado o PR e
  autorizou Sync → Archive em **um novo commit no mesmo PR**, deixando
  o merge a cargo dela. A sequência e o destino foram confirmados via
  `question`. Não se atribui aprovação formal da plataforma a esse relato.
- **Branch:** `feat/redesign-vertice`, sincronizada com a remota após
  `git fetch origin`; PR #18 conferido aberto, não Draft, com base `main`.
  Stash, `.playwright-mcp/` e os três extras do TCC preservados e excluídos.
- **OpenSpec:** raiz local confirmada; schema `prototype-first`,
  artefatos completos e **12/12 tarefas**. Instruções de archive sem
  contexto/guidance adicional; instruções de specs válidas, sem regras
  adicionais configuradas. Nenhuma instalação ou mudança de configuração.
- **Sync concluído em `openspec/specs/`:**
  - `acesso/sessao`: atualizado somente “Tokens ficam só na memória da
    aba”, incluindo a visita/recarga da raiz pública; 11 requisitos
    restantes, título, Purpose e ordem preservados.
  - `interface/home-publica`: criada spec com os 3 requisitos ADDED e
    Purpose copiado integralmente do delta, sem placeholder.
  - `interface/identidade-navegacao`: atualizados F6-IN-01/02/04/06–10
    e adicionados tema compartilhado e contraste/reflow; F6-IN-03/05,
    título, Purpose e ordem dos requisitos existentes preservados.
  - Comparação integral confirmou descrições/cenários dos deltas,
    preservação dos blocos não citados e ausência de cabeçalhos de
    operação nas specs principais.
- **Archive concluído:** diretório inteiro movido para
  `openspec/changes/archive/2026-12-07-redesign-vertice/`.
  Os **20 arquivos** foram conferidos byte a byte contra o HEAD anterior,
  incluindo `.openspec.yaml`, protótipos, tarefas e evidências; nenhum
  arquivo perdido ou acrescentado ao conjunto movido.
- **Verificações reais:** `openspec validate --specs --strict` após Sync
  e `openspec validate --all --strict` após Archive: **16 aprovadas,
  zero falhas** em cada etapa. `openspec list --json` confirmou ausência
  de changes ativas. `git diff --check` aprovado.
- **Entrega:** novo commit documental solicitado para o PR #18, com
  scanner/index e estado remoto conferidos antes de concluir a operação.
  A descrição do PR deve apontar para o caminho arquivado e registrar o
  fechamento, preservando o template e as evidências anteriores.
- **Limites:** sem alterações na aplicação, testes, dependências, PRD,
  decisões técnicas ou configuração de publicação. Build/E2Es/unitários
  não reexecutados nesta operação documental. As evidências anteriores
  permanecem históricas; o aceite continua exclusivamente local.
- **Próximo passo:** revisão do novo commit e merge pela solicitante.
  Sem merge, publicação ou declaração de conclusão integral da v1.
  Referências ao caminho ativo nos registros abaixo são históricas;
  o caminho vigente é o archive indicado nesta seção.

## Entrega para revisão — PR #18 — 07/12/2026

- **Resultado:** aceite exclusivamente local concedido via `question`;
  commits e push autorizados executados; PR aberto **Ready for review**:
  https://github.com/nataliavieirab/locadora-de-veiculos/pull/18
- **Branch/base:** `feat/redesign-vertice` → `main`.
  `git fetch origin` confirmou 0 commits faltantes de `main` antes do push.
- **Commits da entrega:** `dade370` (preflight), `3ce0a4f`
  (referências/critérios), `75190dc` (interface/testes) e `7cf7718`
  (evidências/aceite), além do planejamento anterior `d26b675`.
  Este registro de entrega é documental, sem alteração posterior de
  produto ou testes.
- **Gates:** index com 83 arquivos delimitados; extras TCC e
  `.playwright-mcp/` excluídos. Hashes dos três extras TCC preservados.
  Scanner pré-commits aprovado em
  `.tmp/verificacao/20261207-135239-43796/`; scanner pré-PR aprovado em
  `.tmp/verificacao/20261207-135331-44404/`, no escopo do script.
  Heurística complementar sem padrões selecionados de segredo;
  `git diff --cached --check`, diff completo contra `origin/main` e
  OpenSpec estrito aprovados. Sem repetir testes sem alteração pertinente.
- **Rastreabilidade:** RF-20/CA-13, RNF-04/CA-11, DT-39–41 e tarefas
  1.1–4.1, preservando contratos/regras/jornadas existentes. Resultados,
  falhas e repetições reais detalhados abaixo e em
  `openspec/changes/redesign-vertice/evidencias-apply.md`.
- **Plataforma:** confirmado `OPEN`, `isDraft: false`, base/head corretos
  e labels existentes `enhancement`, `accessibility`, `documentation`.
  Consulta inicial informou `MERGEABLE`, nenhuma revisão e nenhum check
  remoto reportado; isso não constitui aprovação nem sucesso de CI.
- **Próximo passo:** revisão do PR; tratar comentários/checks reais.
  Sync/Archive permanecem pendentes de autorização própria; merge e
  publicação também não autorizados. A change continua ativa, 12/12.
- **Preservação:** stash mantido; extras permanecem locais não rastreados.
  Processos locais de inspeção têm janela de 1 h a partir da inicialização,
  sem alterar a configuração de publicação. Nenhuma credencial exposta.
- **Estado real:** entrega local aceita e enviada para revisão; sem
  Sync, Archive, merge, homologação em produção ou publicação. Não declarar
  conclusão integral da v1 ou integração na `main`.

## Aceite local concedido; preparação de entrega — 07/12/2026

- Depois de disponibilizar a interface/API locais, a solicitante respondeu
  **“Conceder aceite local”** via `question`, aceitando o redesign com as
  evidências e limitações registradas. Não se atribui a essa resposta uma
  lista de testes manuais que ela não informou ter realizado.
- A autorização anterior de commit, push e PR passa a poder ser executada
  após os gates finais. Escopo: artefatos da change, frontend/E2Es,
  correção do preflight, TDD e retomada. Extras do TCC e `.playwright-mcp/`
  excluídos; stash preservado. Sem Sync/Archive, merge ou publicação.
- Commits planejados: correção da resolução do SDK; consolidação das
  referências/critérios; implementação e testes do redesign; evidências
  e retomada. Mensagens em português, Conventional Commits.
- Estado neste registro: aceite obtido e entrega autorizada; commits,
  push e PR ainda não executados. Os registros abaixo são históricos.

## Verificações concluídas; inspeção humana pendente — 07/12/2026

- **Change/branch/modelo:** `redesign-vertice` /
  `feat/redesign-vertice` / `openai/gpt-6.1-sol`, variante não informada.
  Continuação da mesma verificação final 4.1, sem novo bloco de Apply.
- **E2E de shell final:** **1/1 aprovado em 2m58s**,
  `.tmp/verificacao/20261207-132843-32526/e2e.log`, conferido pelo
  principal. Resolve a segunda repetição abaixo; as duas falhas anteriores
  permanecem registradas, sem apresentá-las como execução verde.
- **Consolidado:** backend 168 aprovados; frontend final 299/25 arquivos
  aprovados; build final aprovado; suíte E2E completa inicial 29/29;
  acesso/shell/tema 3/3 após a primeira correção; tema aprovado e shell
  finalmente aprovado após os últimos ajustes. Não somar repetições como
  cenários novos nem afirmar que a execução final de dois títulos foi verde.
- OpenSpec list/status/instructions confirmaram raiz local, schema
  `prototype-first`, planejamento completo e Apply `all_done` com 12/12.
  Essa confirmação é de rastreamento, não aceite humano.
- **Decisões via `question`:**
  1. Para aceite local, a solicitante escolheu **“Quero inspecionar
     primeiro”**. Aceite continua pendente, sem alegar validação manual.
  2. Escolheu **“Autorizar commit, push e PR”**, explicitamente
     **depois do aceite local e dos gates finais**. Autorização condicional:
     não executar enquanto a inspeção/aceite estiverem pendentes.
- Para inspeção, iniciados processos locais próprios, sem nova instalação
  ou edição produtiva: API por `dotnet run --project src/Locadora.Api
  --launch-profile http --no-build --no-restore` em `app/backend`
  e frontend por `npm start -- --host localhost --port 4200` em
  `app/frontend`. A primeira tentativa foi encerrada pelo limite de
  1 s do executor, sem servidor disponível; portas novamente conferidas
  livres, reiniciados com janela de 1 h (PIDs iniciais 35250/35252).
  Usa a configuração local existente; nenhum segredo impresso ou obtido.
  Portas conferidas livres antes de iniciar. Não executar o SQL extra do
  TCC nem criar dados/credenciais por conta própria.
- API confirmou inicialização e banco já atualizado, sem aplicar migrations;
  `/health` retornou HTTP 200. Frontend confirmou servidor em
  `http://localhost:4200/`. A primeira navegação ocorreu antes de abrir a
  porta e foi recusada; depois da confirmação de startup, a home abriu com
  título Vértice e heading esperado. Não é falha de teste ou aceite humano.
- **Próximo passo:** disponibilizar a URL local, aguardar inspeção da
  solicitante e obter aceite explícito via `question`. Só então delimitar
  index, executar scanner/gates finais e criar commits/push/PR Ready for
  review para `main`, sem extras TCC ou `.playwright-mcp/`.
- **Limites:** Chromium, ambiente local, armazenamento privado local de
  fotos; sem nova certificação Firefox/Safari/leitor de tela. Build
  compilado com origem fictícia de teste não é artefato de publicação.
- **Estado real:** sem novos commits, push, PR, Sync, Archive, merge ou
  publicação. Stash preservado; autorização não equivale a execução.

## Verificação final e correções aprovadas — 07/12/2026

- **Change:** `redesign-vertice`, retomada da verificação final 4.1; nenhuma
  tarefa nova de produto ou próximo bloco de Apply iniciado.
- **Branch:** `feat/redesign-vertice`; modelo `openai/gpt-6.1-sol`, sem
  troca; variante efetiva não informada. Progresso recuperado: 12/12.
- **Autorização:** resolver bloqueios, completar E2Es reais e depois
  confirmar aceite local e preparar commits/PR. Sem merge/publicação.
- Via `question`, a solicitante escolheu **“Corrigir ambos”** para dicas
  não hoveráveis e data antiga após meia-noite. Complemento registrado no
  TDD DT-41 e no design/spec da change; não é aceite local.

### Ambiente e verificações concluídas

- O SDK não precisava ser instalado/trocado: `global.json` já permite
  `latestPatch` e `dotnet --version` em `app/backend` resolve 10.0.115.
  Documentação oficial consultada. Corrigido somente o preflight para
  delegar a resolução ao SDK no diretório correto, em vez de comparar
  patches por prefixo.
- `bash -n scripts/preflight.sh`: aprovado. Ensaio isolado com resolvedor
  válido e inválido: ambos deram o código esperado (0 e 1).
- `scripts/preflight.sh --subir`: aprovado, SQL Server iniciado/saudável,
  porta 1433 acessível e conexão disponível sem exposição. O único aviso
  é o working tree recuperado. Sem instalação, novo volume ou credencial.
- Portas E2E verificadas sem listener IPv4 antes da suíte; nenhum processo
  alheio encerrado nem reaproveitamento de servidor habilitado.
- Pelo `verificador`, `scripts/verificar.sh --backend`: **aprovado, 45 s**,
  build com zero avisos/erros e **168 testes (102 domínio + 66 aplicação)**.
  `.tmp/verificacao/20261207-125603-14530/`.
- Pelo `verificador`,
  `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'`: **29/29 aprovados,
  13m28s**, API/SQL Server reais e armazenamento local privado de fotos.
  `.tmp/verificacao/20261207-125652-15680/e2e.log`.
  Os dois títulos de protótipo não foram selecionados. O principal conferiu
  os logs de build/E2E; esta execução não teve falha ou repetição.
- `openspec validate redesign-vertice --strict`: aprovado, inclusive após
  o complemento de cenários da data e das dicas.
- `git diff --check`: aprovado após as correções.
- `scripts/verificar.sh --segredos`: aprovado no escopo do script,
  `.tmp/verificacao/20261207-131225-23764/`.
- Heurística complementar de arquivos da change: sem os padrões
  selecionados de chave privada/token. Não é auditoria universal.

### Correções depois da suíte completa

- Mantida a aplicação intacta até terminar os 29 E2Es, para evitar hot
  reload durante a execução.
- Tema: hover passa a ser do conjunto acionador/dica, com ponte CSS no
  intervalo, preservando Escape, foco e preferência em memória.
- Shell: ponte CSS e tratamento da saída do ponteiro permitem ir/voltar
  entre origem e dica. Foco no acionador mantém a dica disponível.
- Data: atualização local no próximo minuto e retorno de foco/visibilidade;
  cancelamento do relógio/listeners na destruição. Sem consulta remota,
  alteração de cálculo ou remontagem de tela.
- Specs dirigidos acrescentados para hover/Escape, virada do dia em São
  Paulo, retorno à aba, foco e limpeza; E2Es de tema/shell conferem hover
  real. **Verificação pós-correções em andamento**: não confundir os 29
  E2Es anteriores com execução destes novos passos.
- Revisão estática do explorador é insumo, não aprovação humana.

### Pendências e estado real

- Primeira verificação pós-correções: **23 testes dirigidos/2 arquivos
  aprovados em 44 s**, `.tmp/verificacao/20261207-131212-23555/`;
  build aprovado em 16 s, `.tmp/verificacao/20261207-131259-24077/`.
  E2E dirigido já iniciado quando a revisão encontrou mais dois detalhes:
  Escape do tema com foco fora do botão e ponte da dica do header
  sobrepondo a borda inferior do acionador. Aguardar o término do E2E
  antes de ajustar esses detalhes, sem interromper ou contaminar a
  execução com hot reload. Esses resultados não certificam os ajustes
  posteriores ainda não realizados.
- O E2E dirigido dessa primeira versão terminou: **3/3 aprovados em
  4m45s**, `.tmp/verificacao/20261207-131318-24318/e2e.log`.
- Detalhes adicionais corrigidos depois: Escape do tema em captura no
  documento, somente com dica visível e removido no destroy; ponte do
  shell direcional, sem interceptar a borda inferior do botão. Testes
  cobrem foco externo, primeiro Escape consumido/segundo liberado,
  movimento do ponteiro em 12 passos e clique em y=42 no alvo de 44 px.
- Versão final: **299 testes/25 arquivos aprovados em 2m02s**,
  `.tmp/verificacao/20261207-131938-27418/front-testes.log`;
  **build aprovado em 17 s**, `.tmp/verificacao/20261207-132145-28728/`.
  Ambos os logs conferidos pelo principal. Sem alteração produtiva posterior.
- E2E dos dois títulos finais: **tema aprovado e shell falhou**, 2m36s,
  `.tmp/verificacao/20261207-132206-28947/e2e.log`.
  O teste novo procurava “Recolher navegação” após o clique que recolhe;
  snapshot confirmou o botão “Expandir navegação”. Corrigido somente o
  localizador do teste para o acionador estável, mantendo asserções dos
  nomes acessíveis e de `aria-expanded`, sem relaxar o clique na borda.
- Primeira repetição somente do shell: falhou em 2m34s,
  `.tmp/verificacao/20261207-132521-30710/e2e.log`. Os cliques novos
  gravavam preferência manual expandida antes de conferir o padrão por
  largura; o produto conservava corretamente 280 px e o teste esperava
  80 px. Movida somente a checagem de cliques para depois do loop dos
  padrões, no trecho de preferência manual. Nenhuma expectativa original
  removida ou regra produtiva alterada.
- Segunda repetição somente do shell em andamento; não repetir tema
  aprovado, backend, 299 unitários ou build sem nova alteração pertinente.
- Obter aceite local explícito via `question` com resultados/limitações.
- Material preparatório do PR em `.tmp/pr-redesign-vertice.md` preserva
  as seções do template, mas não é PR aberto.
- `git fetch origin` executado: `origin/main...HEAD` 0/1. Não existe PR
  para esta head na consulta; labels existentes úteis: `enhancement`,
  `accessibility`, `documentation`. Regras consultadas: PR obrigatório,
  histórico linear, integração por rebase; merge não autorizado.
- Workflows versionados de publicação são manuais; não atribuir CI remota
  às verificações locais.
- Extras do TCC e `.playwright-mcp/` preservados e fora do escopo do PR.
  Stash mantido. Sem commit, push, PR, Sync, Archive, merge ou publicação.

## Recuperação e conferência — 07/12/2026

- Pedido: restaurar o stash, conferir implementação e evidências e indicar o
  próximo passo. Não houve autorização de commit, push, PR ou publicação.
- Branch: `feat/redesign-vertice`, HEAD `d26b675`.
- Modelo: `openai/gpt-6.1-sol`; variante efetiva não informada.
- `git stash apply 'stash@{0}'` restaurou sem conflitos o trabalho de
  03/12/2026. O stash permanece preservado; não foi usado `pop` ou `drop`.
- Conferência byte a byte: os 84 arquivos do stash, incluindo não rastreados,
  coincidiram com as cópias recuperadas antes deste registro.
- Roteiros do TCC, SQL de preparação e `.playwright-mcp/` foram preservados.
  Sua recuperação não os inclui automaticamente no escopo do futuro PR.
- `scripts/progresso-apply.sh redesign-vertice`: 12/12 tarefas marcadas.
  Isso descreve o registro recuperado, não novo aceite ou homologação.

### Conferência da implementação e evidências

- Inspeção dirigida de rotas, home, tema, alternador, fontes/tokens, shell e
  alterações nos E2Es. Raiz pública implementada, destinos derivados da
  sessão local, guards administrativos e de saída mantidos. O tema está
  separado das credenciais; ativos de fonte são locais.
- Favicon PNG: 96 × 96, SHA-256
  `e83dfb12d209c2da1390e424398f81e745992339073f7e6ef38ae8b5aea1b522`,
  coincidente com o design.
- Logs históricos de `.tmp/verificacao/20261202-202427-283653/` confirmam
  294 testes/24 arquivos aprovados e build concluído.
- Existem 56 montagens lado a lado e JSON válido de estilos computados
  com 240 registros em `.tmp/verificacao/redesign-vertice/`.
  Inspeção visual nesta sessão limitada às montagens Home/1440/escuro e
  Planos/390/claro; não equivale a repetir as 240 combinações.
- `evidencias-apply.md` registra limitações de E2E e uso de respostas
  sintéticas nas inspeções. Não tratar essas capturas como prova de
  integração ponta a ponta com API real.

### Verificações executadas nesta sessão

- `git diff --check`: aprovado após restauração.
- `scripts/preflight.sh`: falhou. SDK disponível 10.0.115 difere do
  10.0.112 fixado; SQL Server parado e porta 1433 sem conexão.
  Nenhum serviço iniciado, dependência instalada ou SDK alterado.
- `scripts/verificar.sh --front --front-build --segredos`:
  scanner aprovado no escopo do script; 294 testes/24 arquivos aprovados;
  build recusado por ausência de `URL_API_PUBLICA`.
  Logs: `.tmp/verificacao/20261207-124302-9772/`.
- Após corrigir somente o ambiente do comando,
  `URL_API_PUBLICA=https://api.example.invalid scripts/verificar.sh --front-build`:
  aprovado, 15 s. Origem fictícia apenas para verificação de compilação;
  o artefato não está configurado para publicação.
  Logs: `.tmp/verificacao/20261207-124501-10521/`.
- Sem nova execução de integração, E2E, OpenSpec estrito ou inspeção
  interativa de acessibilidade. Validação OpenSpec e integração citadas no
  arquivo recuperado permanecem evidências históricas, não reexecuções.

### Próximo passo

1. Resolver, com autorização aplicável, o SDK e a inicialização do SQL
   Server; repetir preflight após a mudança de ambiente.
2. Completar a regressão E2E com API/SQL reais, começando por acesso,
   shell e tema, sem encerrar processos alheios para liberar portas.
3. Rever as evidências finais, confirmar aceite local e validar OpenSpec
   estrito antes de preparar commits/PR.
4. Delimitar arquivos da change, excluir extras do TCC do PR salvo decisão
   explícita, e executar os gates de commit/PR. Sync/Archive conforme o
   fluxo aprovado; merge e publicação exigem autorização própria.

Nenhum código foi corrigido nesta recuperação. Não houve commit, push,
abertura de PR, Sync, Archive, merge, publicação ou novo aceite humano.
