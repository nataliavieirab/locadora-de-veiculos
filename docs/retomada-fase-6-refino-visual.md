# Retomada — `fase-6-refino-visual`

## Sync e Archive para o PR #7 — 29/11/2026

- A solicitante pediu Sync e Archive antes de eventual merge, em novo
  commit na mesma PR. Via `question`, confirmou a sequência Sync → Archive,
  commit e envio ao PR #7, sem merge.
- Branch existente: `feat/fase-6-refino-visual`, sincronizada com a remota
  após `git fetch origin`. Arquivos locais não rastreados preservados e
  excluídos do commit: `.cursor/`, `.playwright-mcp/` e
  `docs/Guia_deploy_LocaCar.pdf`.
- Schema `prototype-first`: todos os artefatos concluídos e **48/48 tarefas**.
  `openspec validate fase-6-refino-visual --strict` aprovado antes do Sync.
- Sync: adicionados F6-VE-01–03 à spec `cadastros/veiculos`, preservando
  integralmente o conteúdo anterior; criadas `interface/identidade-navegacao`
  (F6-IN-01–10) e `interface/visao-geral` (F6-VG-01–04) em `openspec/specs/`.
  Purpose das novas specs copiado dos deltas; requisitos e cenários
  comparados integralmente, sem cabeçalhos de operação nas specs principais.
- Archive: change movida integralmente, incluindo `.openspec.yaml`,
  deltas, tarefas e protótipos, para
  `openspec/changes/archive/2026-11-29-fase-6-refino-visual/`.
- `openspec validate --specs --strict` aprovado após Sync:
  **14 specs aprovadas, zero falhas**. Após Archive,
  `openspec validate --all --strict`: **14 aprovadas, zero falhas**;
  `openspec list --json` confirmou ausência de changes ativas.
- Conferência do Archive confirmou os **45 arquivos byte a byte** contra
  o HEAD anterior. `git diff --cached --check` e
  `scripts/verificar.sh --segredos` aprovados; log do scanner em
  `.tmp/verificacao/20261129-170334-189446`, limitado ao escopo do script.
- Sem alteração de código, testes, dependências, regras ou contratos;
  build e suítes da aplicação não reexecutados nesta operação documental.
  Referências anteriores ao caminho ativo nos registros históricos
  descrevem o estado das respectivas sessões; o caminho vigente é o
  arquivo acima. F6 continua aceita apenas localmente; publicação,
  conclusão da v1 e merge não foram executados por esta operação.

## Preparação do PR — 29/11/2026

- Pedido da solicitante: fechamento documental já validado manualmente;
  preparar PR para `main`, confirmar commit/push antes de executá-los e
  não fazer merge. Não é novo bloco de Apply.
- Via `question`, autorizou **“Autorizar commit, push e PR”**, após gates,
  na branch `feat/fase-6-refino-visual`, Ready for review e sem merge.
  Escopo inclui os 11 commits anteriores de planejamento, aplicação/testes,
  documentação/assets/SDD da change e repasse de `--grep` no wrapper.
  `.cursor/`, `.playwright-mcp/` e `docs/Guia_deploy_LocaCar.pdf`
  excluídos do escopo, preservados localmente.
- `git fetch origin` executado; `origin/main...HEAD` inicialmente 0/11:
  nenhuma atualização de `main` faltante. Nenhum PR aberto para `main`
  nem PR anterior com esta head na consulta inicial.
- Labels existentes selecionadas: `enhancement`, `documentation`,
  `accessibility`. Regras consultadas: PR, histórico linear, sem force-push
  ou exclusão de `main`; integração permitida por rebase, não executada.
- Verificações novas: OpenSpec estrito aprovado; `git diff --check` aprovado;
  `scripts/verificar.sh --segredos` aprovado,
  `.tmp/verificacao/20261129-165453-182774`, com limites do scanner.
- Após preparar explicitamente o escopo no index:
  `git diff --cached --check` e scanner aprovados,
  `.tmp/verificacao/20261129-165703-184519`; heurística complementar dos
  arquivos finais não encontrou os padrões selecionados de chave privada,
  token ou senha literal. Não é auditoria universal.
  Hashes dos SVGs origem/destino e da Manrope confirmados, OFL presente;
  `bash -n scripts/verificar.sh scripts/progresso-apply.sh` aprovado.
  Progresso somente leitura confirmou 48/48, sem alterar tasks/snapshots.
- Logs históricos finais de build (348,31 kB), E2E (2/2), Vitest (22/2
  arquivos) e bloco 5 (104/6 arquivos) conferidos, não reexecutados.
  Sem alteração produtiva ou de teste nesta preparação.
- Material vigente do PR acrescentado em `app/docs/pr-fase-6-refino-visual.md`,
  preservando histórico; estado do aceite local consolidado no TDD §8.21,
  sem mudar requisitos ou decisões.
- Revisão inicial do explorador foi parcial: sua restrição a leitura/busca
  impediu comparação Git integral. Não conta como aprovação independente.
  Conferência Git complementar solicitada a agente com terminal.
- Conferência complementar concluída: 138 arquivos do conjunto final
  contra `origin/main`, código/testes/CSS/documentação/SDD e novos arquivos
  revisados estaticamente; nenhum bloqueio real identificado. Protótipos
  conferidos estruturalmente e scripts comparados com `HEAD`; PNGs sem
  nova inspeção visual. Relatório do agente é insumo da revisão principal,
  não aprovação humana, teste executado ou auditoria universal.
- A descrição vigente mantém as quatro seções do template e foi extraída
  para `.tmp/pr-fase-6-refino-visual.md`; sem workflow CI versionado nem
  resultado remoto presumido. Commits delimitados em wrapper, fundação,
  shell/acesso, painel, frota, demais módulos e documentação da F6.
- Sete commits autorizados criados. A checagem adicional do diff completo
  `origin/main...HEAD` revelou seis espaços finais no texto de licença dos
  protótipos provenientes dos commits anteriores (a checagem do working
  tree/index não os mostrava). Removidos somente esses seis espaços,
  sem alterar conteúdo da licença, scripts, layout ou bytes de fonte/SVG.
  Correção documental separada, sem repetir testes produtivos.
- Estado neste registro: autorização obtida; commit, push e abertura ainda
  não executados. Sem Sync, Archive, publicação ou merge.

## Bloco 6 — 29/11/2026 — Gates humanos concluídos; aceite exclusivamente local

- **Change / fase:** `fase-6-refino-visual` / F6 local.
- **Branch:** `feat/fase-6-refino-visual`, preservada com todas as alterações
  e exclusões preexistentes; nenhuma outra branch criada.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante efetiva não exposta
  pelo ambiente, sem troca de modelo ou fallback.
- **Autorização:** somente bloco 6, janela 6.1–6.6; sem outro bloco,
  commit, push, PR, Sync, Archive, merge ou publicação. O “Continue”
  recebido nesta sessão foi tratado como retomada do mesmo bloco.
- **Progresso:** **48/48 (100%)**, conferência aprovada. Somente os
  checkboxes **6.3 e 6.5** mudaram nesta sessão. 6.1/6.2/6.4/6.6 já
  concluídas foram preservadas, assim como todos os demais blocos.

### Decisões e evidências humanas

1. Pedido inicial informa validação manual dos blocos 7, 8 e demais blocos.
   Isso não foi tratado automaticamente como aceite formal da F6.
2. Via `question`, a solicitante confirmou **“Sim, teclado validado”**
   para acesso, cadastros, painel, detalhe de veículo, contratação e
   devolução na versão final: foco visível, abertura/fechamento e
   restituição de foco dos diálogos, sem impedimentos. Com a cobertura
   por títulos/ações já documentada, **6.3 atendida**.
3. Em questão posterior, escolheu **“Conceder aceite local”** contra
   **F6-01–F6-05**, depois da confirmação de teclado e da apresentação das
   evidências/limitações. **6.5 atendida; F6 aceita exclusivamente no
   ambiente local**. Não significa v1 pronta, publicação ou uso real.
4. Observação dos cards do painel em 768 px com sidebar expandida
   manualmente permanece registrada, não corrigida. Aceite conhecido
   não demonstra correção nem elimina limites de navegador/estados.

### Realizado / arquivos afetados

- `app/docs/validacao-fase-6-refino-visual.md`: registro vigente de 6.3/6.5,
  cobertura histórica, confirmação de teclado, critérios aceitos e limites.
- `app/docs/pr-fase-6-refino-visual.md`: estado humano atualizado; material
  continua local, sujeito aos gates de revisão e autorização para abertura.
- `openspec/changes/fase-6-refino-visual/tasks.md`: somente 6.3/6.5
  marcadas após as confirmações; textos das tarefas intactos.
- Este registro de retomada, acrescentado sem apagar histórico.
- **Nenhuma implementação adicional necessária:** código, testes,
  dependências, configurações, backend, regras, contratos, PRD e TDD
  não editados. Nenhum comportamento ou checkbox de outro bloco alterado.
- **Rastreabilidade:** 6.3/6.5, F6-01–F6-05 e vínculos existentes com
  F6-IN-01–10, F6-VG-01–04, F6-VE-01–03, RNF-04, CA-11 e DT-14/32.
  Não se presume aceite integral de outros requisitos ou fases.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`: **passou**, um aviso de working tree
   preexistente; sem iniciar serviço, instalar dependência ou obter segredo.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --snapshot`:
   **passou**, 46/48, janela exclusiva 6.1–6.6, em
   `.tmp/apply-bloco/fase-6-refino-visual-bloco-6.json`.
3. Configuração OpenSpec lida; `openspec list --json`,
   `openspec status --change fase-6-refino-visual --json` e
   `openspec instructions apply --change fase-6-refino-visual --json`:
   raiz local reconhecida, schema `prototype-first`, planejamento completo,
   Apply `ready`, duas tarefas pendentes. Diagnóstico não é teste nem aceite.
4. Conferência documental pelo principal de artefatos, critérios, referências
   e logs históricos: bloco 6 confirmou 28 selecionados (16 passaram/
   12 falharam), repetição de 12 (nove passaram/três falharam), repetição
   final de três (três passaram). Não se apresenta a primeira suíte como
   verde nem se atribui cobertura inexistente. E2E/build final do bloco 8
   também lidos: dois aprovados e build concluído, inicial 348,31 kB.
   **Leitura de evidência existente, não nova execução.**
5. Após marcar somente 6.3/6.5,
   `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --conferir`:
   **conferência aprovada, 48/48, sem checkbox fora do bloco**.

Sem nova execução de Playwright, Vitest, build, scanner, backend, integração
ou suíte visual. Testes/scanner já aprovados não repetidos sem mudança de
código; 6.4 não reaberta. Scanner histórico mais recente:
`.tmp/verificacao/20261129-163549-170308`, exit 0 no escopo do script,
não auditoria universal nem resultado desta sessão.

Explorador acionado para busca ampla, mas atingiu limite de uso sem
relatório; não atribuir revisão independente à tentativa. Conferência
documental completada pelo principal sem trocar de modelo. Não houve
verificação nova independente a delegar ao verificador.

### Pendências, limites e encerramento

- **Passo seguinte: validação manual deste fechamento documental pela
  solicitante.** Não se repete nem se nega a passagem manual de teclado
  e o aceite local já explicitamente confirmados.
- Manter a observação do painel estreito e limitações de Chromium,
  cache/perfil habitual, Firefox/Safari, leitor de tela e estados não
  observados. Aceite não é certificação universal nem prova de correção.
- Não há tarefa pendente nesta change nem próximo bloco de implementação
  criado/autorizado. Qualquer próximo bloco/complemento somente em
  **sessão nova, após autorização explícita**, com
  `/apply-bloco fase-6-refino-visual <próximo>` e escopo aprovado.
  “Pode seguir”, “próximo bloco” ou “já validei” na mesma sessão não autorizam.
- **Estado real:** alterações apenas locais; sem commit, push, PR, merge,
  Sync, Archive ou publicação. F6 aceita localmente; v1 não declarada pronta.
  PR não aberto nem declarado apto à abertura. Sessão encerrada neste bloco.

## Bloco 8 — 29/11/2026 — Retomada concluída; validação manual pendente

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; alterações preexistentes,
  exclusões e configuração do wrapper preservadas. Sem criar outra branch.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante efetiva não exposta
  pelo ambiente, sem troca de modelo.
- **Autorização:** somente 8.1–8.6, em sessão nova; sem outro bloco,
  commit, push, PR, Sync, Archive, merge ou publicação.
- **Decisões:** referências/plano previamente aprovados mantidos; nenhuma
  nova decisão de escopo, contrato ou produto necessária.
- **Progresso:** **46/48 (96%)**. Todas **8.1–8.6 concluídas**; nesta
  retomada marcadas somente **8.4–8.6**. **6.3/6.5 continuam abertas**.
  A conferência informa “último bloco em andamento” pelas pendências
  humanas anteriores; não significa que falte tarefa do bloco 8.
  F6 e v1 não concluídas.

### Realizado / arquivos afetados

- **8.1–8.3:** implementação anterior preservada: novos SVGs locais,
  shell 168 × 45/símbolo nativo 34 × 34 em caixa 32 × 32, editorial
  compartilhado de login/registro com imagem proporcional e sem marca
  textual/assinatura separada. Hashes e fundos aprovados mantidos.
  Nenhum código produtivo ou dos quatro specs anteriores foi editado
  nesta retomada; não se inventou implementação adicional.
- **8.4:** completado o E2E que não havia iniciado na sessão anterior;
  ambos os títulos passaram. Os 22 Vitest já aprovados foram preservados,
  sem repetição, e seu log histórico foi lido pelo principal.
- **8.5:** build final e inspeção dirigida de apresentação concluídos.
  Instrumento temporário `app/inspecao-bloco8.cjs` criado e removido,
  sem nova suíte/arquivo de teste persistente. Servidor HTTP, navegadores
  e perfis temporários próprios encerrados/removidos.
- **8.6:** evidências/inventário/material local do PR em
  `app/docs/{validacao,pr}-fase-6-refino-visual.md` atualizados,
  histórico preservado; somente três checkboxes desta janela alterados
  em `openspec/changes/fase-6-refino-visual/tasks.md`; este registro.
- **Rastreabilidade:** F6-IN-01/04/09, preservação de F6-IN-05/10,
  RNF-04, CA-11 e DT-02/14/32. PRD/TDD, backend, módulos, regras,
  contratos, dependências e ferramentas não alterados.

### Verificações efetivamente executadas nesta retomada

1. `scripts/preflight.sh`: **passou**, um aviso de working tree
   preexistente; SQL Server saudável, sem iniciar serviço/instalar dependência.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8 --snapshot`:
   **passou**, 43/48, janela exclusiva 8.1–8.6;
   `.tmp/apply-bloco/fase-6-refino-visual-bloco-8.json`.
3. Configuração e OpenSpec list/status/instructions Apply: raiz local
   reconhecida, schema `prototype-first`, planejamento completo/Apply ready;
   contexto lido. Não são testes nem aceite humano.
4. Consulta única de disponibilidade HTTP da URL antes do E2E:
   `curl` → **exit 7/HTTP 000**. Bloqueio anterior ausente; nenhum
   processo alheio encerrado nem `reuseExistingServer` alterado.
5. Pelo `verificador`, uma vez
   `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`:
   **exit 0, dois selecionados/dois aprovados, zero falhos/pulados, 4m58s**.
   `.tmp/verificacao/20261129-162610-163940/e2e.log`.
   Títulos: `registro, login, logout, recarga e duas empresas nas duas origens`;
   `shell cadastral protege rotas, navega em desktop/mobile e exige reautenticação após recarga`.
   Cobertura e limites reais detalhados em `app/docs/validacao-fase-6-refino-visual.md`.
6. Pelo `verificador`, uma vez `scripts/verificar.sh --front-build`:
   **exit 0, 16 s, inicial 348,31 kB, sem aviso de budget**.
   `.tmp/verificacao/20261129-163111-166687/front-build.log`.
   Sem alteração produtiva posterior; logs do verificador lidos pelo principal.
7. Inspeção do build por HTTP próprio, Chromium **159.0.8154.6**:
   **34 combinações**, altura 900 px, normal/reduzido, login/registro
   em 1440/768/767/390/320; shell expandida/trilho em 1440,
   trilho/expansão manual em 768, drawer em 767/390/320.
   Imagens carregadas/proporcionais, alternativa única, sem ação/tabulação,
   marca sem sobreposição com controle/acento/título; sem overflow horizontal
   da página ou exceção JS. Tab/foco visível no acesso; Espaço mantém foco
   na alternância; Enter abre drawer, Shift+Tab/Tab contidos e Escape
   restitui foco/limpa bloqueios; redução remove transições.
8. `scripts/verificar.sh --segredos`: **exit 0**, nenhuma ocorrência no
   escopo do scanner; `.tmp/verificacao/20261129-163549-170308`.
   Não é auditoria universal de ignorados/não rastreados/histórico.
9. `git diff --check`: **passou**, sem saída, depois da consolidação
   em `app/docs/`; não repetido.
10. Após marcar somente 8.4–8.6,
    `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8 --conferir`:
    **conferência aprovada, 46/48, sem checkbox fora da janela**.

Sem Vitest repetido, outras jornadas, suíte completa, backend ou integração.
Os resultados históricos da tentativa parcial abaixo não foram apagados
nem apresentados como novas execuções.

### Evidências visuais, limites e próxima ação

- `.tmp/verificacao/inspecao-bloco-8-retomada/medidas.json` e capturas.
  Shell 168 × 45/32 × 32; acesso aproximadamente 240 × 64,281 em
  1440/768, esquerda 9,333%/topo 5%, limite 14cqh; painel/logo ocultos
  juntos abaixo de 768, sem imagem adicional no formulário.
  Leitura visual efetiva de login 1440/767, registro 768/320 reduzido,
  shell 768 trilho/expandida e drawer 320 reduzido.
- HTTP 200/MIME/decodificação e hashes do build conferidos separadamente
  da pintura de aba. Logo:
  `1a1be355ae6448d9cabc8bd693b80081806853e665827bb4b6fbcb76d15c53b3`;
  favicon:
  `f2e80d282aa9622e0be076564d73e45ed76abdcfdf767cbc0d4763fe060eb26c`.
  Fundos aprovados preservados, sem redesenho/recoloração/crop.
- Prancha `favicon-16-32-fundos.png`: recurso em 16/32 sobre claro/escuro,
  não prova da aba. **Pintura real do símbolo junto a “Vértice” observada**
  em `aba-{clara,escura}-faixa.png`, janelas Chromium próprias, perfis
  temporários novos e esquemas Claro/Escuro selecionados somente neles.
  Tema GTK inicialmente deixou ambas escuras; houve tentativa de localizar
  Configurações pelo título em outro idioma. Ajustado somente o instrumento,
  refeitas somente as abas, sem repetir as 34 combinações, testes ou build.
- Fixtures de sessão/consultas só no navegador da inspeção; não são prova
  da API/autenticação, cobertas separadamente pelo E2E real. Nenhuma captura
  de protótipo foi usada como evidência produtiva ou aceite.
  Context7 Playwright: versão 1.65.1 não indexada, documentação atual servida.
- Limites: Chromium, sem certificação de cache/perfil habitual, Firefox/Safari,
  leitor de tela ou todos os estados/alturas. A sobreposição preexistente
  texto/ícone dos cards do painel em 768 expandida manualmente continua
  registrada, fora do recorte de marca, sem alterar módulo para corrigi-la.
- **Passo seguinte: validação manual pela solicitante**, incluindo marca,
  teclado e favicon no navegador habitual. Passagem/aceite 6.3/6.5 não
  obtidos nem marcados. Não declarar F6/v1 concluídas ou PR apto à abertura.
- Não há próximo bloco de implementação autorizado nesta sessão.
  Qualquer próximo bloco/complemento só pode existir em **sessão nova,
  após autorização explícita**, com `/apply-bloco fase-6-refino-visual <próximo>`
  e escopo efetivamente aprovado. Não inventar bloco 9 nem adiantar tarefas.
  “Pode seguir”, “próximo bloco” ou “já validei” na mesma sessão não autorizam.
- **Estado real:** apenas alterações locais; sem commit, push, PR, merge,
  Sync, Archive ou publicação. Sessão encerrada após este registro.

## Bloco 8 — 29/11/2026 — Parcial; E2E bloqueado na inicialização

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; alterações preexistentes e exclusão
  da antiga fonte `(2)` preservadas, sem criar outra branch.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante efetiva não informada
  pelo ambiente, sem troca de modelo.
- **Autorização:** apenas 8.1–8.6; sem commit, push, PR, Sync, Archive,
  publicação ou continuação em outro bloco.
- **Decisões:** mantidas as referências e o plano explicitamente aprovados
  na preparação abaixo; nenhuma nova decisão de escopo/contrato presumida.
- **Progresso:** **43/48 (90%)**. Marcadas somente **8.1–8.3**.
  **8.4 parcial; 8.5 não iniciada; 8.6 parcial**. 6.3/6.5 continuam abertas.
  Bloco, F6 e v1 não concluídos.

### Implementado / arquivos afetados

- **8.1:** XML/estrutura e hashes revalidados; fontes novas 168 × 45 e
  34 × 34/viewBox correspondentes. Não encontrados scripts, eventos,
  raster, referências externas, DOCTYPE/entidades, foreignObject ou
  animações. Cópias byte a byte em
  `app/frontend/public/{logo-vertice,favicon-vertice}.svg`.
  Fundos `#173C35`/`#134038` preservados, sem metadata fabricada,
  redesenho/recoloração/corte/restauração de fonte excluída.
- **SHA-256 origem = destino:** logo
  `1a1be355ae6448d9cabc8bd693b80081806853e665827bb4b6fbcb76d15c53b3`;
  favicon `f2e80d282aa9622e0be076564d73e45ed76abdcfdf767cbc0d4763fe060eb26c`.
- **8.2:** encaixes existentes do shell mantidos: logo 168 × 45 e
  símbolo nativo 34 × 34 em caixa 32 × 32. Acrescentado apenas
  `object-fit: contain` à `.logo` em `src/styles/shell-vertice.css`;
  símbolo já tinha esse encaixe. Template, controles, geometrias,
  transições e navegação não modificados. `src/index.html` conferido:
  título global, link local e MIME do favicon já corretos, preservados.
- **8.3:** `app/frontend/src/app/features/acesso/editorial-acesso.component.ts`
  troca somente marca textual/assinatura separada por uma imagem local
  com alternativa acessível. `editorial-acesso.css` remove estilos textuais
  obsoletos desse bloco e aplica esquerda 9,333%, topo 5%, largura
  `min(240px, 72cqw)`, altura automática/máximo 14cqh, conteúdo contido
  à esquerda/topo. Demais textos, ciclo, acento, rodapés e ocultação conjunta
  abaixo de 768 px preservados; login/registro/formulários não editados.
- **8.4 parcial:** somente specs existentes
  `app/frontend/src/app/{shared/shell-cadastral.component.spec.ts,features/acesso/login.component.spec.ts}`
  e `app/e2e/tests/{shell-cadastral,acesso}.spec.ts`.
  Cobertura de composição compartilhada login/registro, imagem única,
  alternativa, ausência de ação/tabulação, rodapés e metadados;
  distinção dimensão nativa 34 × 34/caixa 32 × 32. Assertions funcionais
  preservadas. Assertions E2E novas ainda sem execução.
- **8.6 parcial:** evidências/inventário/material local do PR em
  `app/docs/{validacao,pr}-fase-6-refino-visual.md` atualizados com
  resultados, hashes, bloqueio e limites; histórico preservado.
- **Rastreabilidade:** F6-IN-01/04/09, preservação de F6-IN-05/10,
  RNF-04, CA-11, DT-02/14/32. Sem mudança de PRD/TDD, módulos, backend,
  regras, contratos, configuração, ferramenta ou dependência.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`: **passou**, aviso de working tree preexistente.
   SQL Server saudável; nenhum serviço iniciado ou dependência instalada.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8 --snapshot`:
   **passou**, janela 8.1–8.6, 40/48;
   `.tmp/apply-bloco/fase-6-refino-visual-bloco-8.json`.
3. OpenSpec list/status/instructions Apply: raiz local reconhecida,
   schema `prototype-first`, planejamento completo/Apply `ready`;
   configuração lida. Não são testes nem aceite.
4. Parser XML/inspeção estrutural/dimensões/hashes e igualdade byte a byte
   das duas fontes/destinos confirmados pelo agente principal.
5. Pelo `verificador`, uma vez:
   `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts' --include 'src/app/features/acesso/login.component.spec.ts'`
   → **exit 0, 22 testes/2 arquivos, 34 s do wrapper, 26,94 s Vitest**.
   `.tmp/verificacao/20261129-160051-147900/front-testes.log`.
   Aviso JSDOM “Not implemented: navigation to another Document”, sem falha.
6. Pelo `verificador`, uma vez:
   `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`
   → **exit 1, 1 s, bloqueado na inicialização**:
   `http://127.0.0.1:5285/health` já em uso.
   `.tmp/verificacao/20261129-160128-148433/e2e.log`.
   O filtro consta no log; seleção/quantidade/títulos individuais não
   informados. **Nenhum teste executado**, sem cenário aprovado/falho/pulado
   nem cobertura produtiva atribuível a esta invocação.
7. `scripts/verificar.sh --segredos`: **exit 0**, nenhuma ocorrência no
   escopo do script; `.tmp/verificacao/20261129-160328-149403`.
   Não é auditoria universal de ignorados/não rastreados/histórico.
8. `git diff --check`: **passou**, sem saída, após produto/tests e
   documentação de resultados; não repetido.
9. Após marcar apenas 8.1–8.3,
   `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8 --conferir`:
   **conferência aprovada**, 43/48, sem checkbox fora da janela.
   Bloco permanece em andamento; não se confunde conferência com conclusão.

Logs dos testes conferidos pelo agente principal. Context7 Angular
consultado: 22.3.0 não indexada, documentação atual servida sobre cópia
as-is de `public/`. Testes dirigidos confirmam compilação dos templates,
não o build produtivo final.

### Bloqueio, limites e retomada

- Não investigar/encerrar processo alheio nem mudar `reuseExistingServer`.
  Resolver com o responsável o uso preexistente da URL antes de nova
  tentativa autorizada; preflight verde não demonstrava URL E2E livre.
- Não repetidos testes/comandos. **8.5 não iniciada:** sem
  `--front-build`, inspeção produtiva em 1440/768/767/390/320,
  capturas, teclado real/movimento reduzido, favicon 16/32 ou abas
  claras/escuras nesta sessão. Havia DISPLAY X11 e ferramentas de captura,
  mas nenhum navegador de inspeção foi lançado; instrumento temporário
  preparado e removido sem execução após o bloqueio.
- Não alegar HTTP/decodificação/pintura da aba dos novos SVGs nem usar
  capturas dos protótipos/bloco 7 como prova produtiva atual.
  JSDOM não comprova geometria/ocultação CSS/teclado real.
- Sem outras jornadas, suíte completa, backend ou integração.
- **Passo seguinte de aceite: validação manual pela solicitante**,
  incluindo marca/teclado/favicon habitual, após completar as verificações
  pendentes. Aceite não obtido; 6.3/6.5 preservadas.
- Retomar **o próprio bloco 8**, somente em **sessão nova**, após
  resolução do bloqueio e autorização explícita:
  `/apply-bloco fase-6-refino-visual 8`.
  Não repetir os 22 testes aprovados sem mudança posterior do código;
  completar E2E de 8.4, build/inspeção de 8.5 e fechamento de 8.6.
- Não existe autorização de próximo bloco nesta sessão. “Pode seguir”,
  “próximo bloco” ou “já validei” não autorizam continuação. Qualquer
  próximo bloco exige sessão nova e autorização explícita; não o adiantar.
- **Estado real:** alterações locais sem commit, push, PR, merge, Sync,
  Archive ou publicação. Encerramento desta sessão com bloco parcial.

## Preparação do bloco 8 — 29/11/2026 — Referências e plano aprovados; Apply não iniciado

- **Change / branch:** `fase-6-refino-visual` / `feat/fase-6-refino-visual`, sem criar outra. Alterações locais e exclusão da antiga fonte SVG `(2)` pela solicitante preservadas.
- **Modelo:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente, sem troca de modelo.
- **Pedido vigente:** deixar de explorar geração/refinamento da marca e aplicar os novos SVGs fornecidos. Via `question`, escopo confirmado: shell, favicon e painéis verdes de login/registro. Revisão de proposal/design/spec/protótipos/tasks/retomada aprovada por artefato; após ver as capturas, a solicitante aprovou explicitamente **“Aprovar referências e plano”** para implementação em outra sessão.
- **Estado:** **40/48 tarefas**. Acrescentadas somente **8.1–8.6 abertas**; bloco 7 e todas as tarefas concluídas preservados. **6.3/6.5 continuam pendentes**. Aprovação das referências não é aceite da aplicação nem conclusão da F6/v1.
- **Não implementado nesta preparação:** nenhuma edição em `app/`, nenhuma substituição das cópias produtivas, teste de aplicação, build, commit, push, PR, merge, Sync, Archive ou publicação. PRD/TDD não alterados. As propostas visuais da exploração anterior não foram aprovadas; a referência vigente é a aplicação dos novos arquivos fornecidos e aprovada nesta preparação.

### Arquivos e decisões para o Apply

- Fontes em `docs/referencias-visuais/figma-vertice/`: `logo-vertice.svg`, 168 × 45, SHA-256 `1a1be355ae6448d9cabc8bd693b80081806853e665827bb4b6fbcb76d15c53b3`; `favicon-vertice.svg`, 34 × 34, SHA-256 `f2e80d282aa9622e0be076564d73e45ed76abdcfdf767cbc0d4763fe060eb26c`.
- Destinos `app/frontend/public/` **ainda contêm os SVGs anteriores**: logo `eb8a8ddefcab1d06b90b0fc14c049d1da1447afb679a0d143415641553d37824`; favicon `f29b3e6aa8641a79765ce11c54e4a06d308347877289162386e490eb5868575c`. A nova sessão deve revalidar fontes/hashes e fazer cópias byte a byte, sem reconstrução, recoloração ou corte.
- Fundos incorporados dos novos recursos: logo `#173C35`, símbolo `#134038`; diferença informada e preservação aprovada. Não fabricar transparência nem metadata ausente; preservar procedência existente e registrar hashes dos derivados distribuídos.
- Shell: mesma logo 168 × 45, símbolo nativo 34 × 34 apresentado proporcionalmente em 32 × 32; blocos/controles/geometria/foco intactos. Título global e link/MIME do favicon mantidos.
- Acesso: imagem no `EditorialAcessoComponent`, substituindo somente a marca textual e assinatura separada; esquerda 9,333%, topo 5%, largura `min(240px, 72cqw)`, altura automática/máximo 14cqh, `object-fit: contain` e alinhamento esquerdo/superior. Sem link/foco/assinatura duplicada. Preservar todos os demais textos, formulários/validações/navegação e rodapés; painel e logo ocultos juntos abaixo de 768 px.
- Rastreabilidade: F6-IN-01/04/05/09/10, RNF-04, CA-11, DT-02/14/32. Não alterar módulos, regras, contratos, backend, ferramentas ou dependências.

### Planejamento atualizado e verificações reais desta preparação

1. Branch/working tree, retomada e configuração OpenSpec conferidos; `openspec list --json` reconheceu raiz local; status/instructions Apply informaram schema `prototype-first`, 40/42 antes da revisão. Não constituem teste nem autorização implícita de Apply.
2. Parser XML, inventário de elementos/dimensões e hashes dos cinco SVGs locais; busca inicial nos dois novos sem scripts/eventos/raster/referências externas/DOCTYPE/entidades. Não é auditoria exaustiva nem teste produtivo.
3. `proposal.md` e `design.md` receberam revisão vigente sem apagar histórico; spec `interface/identidade-navegacao` reconciliou F6-IN-01/04/09; specs de frota/painel intactas. `tasks.md` acrescentou o bloco 8 sem mudar os 42 checkboxes anteriores.
4. **12 HTMLs existentes** receberam favicon incorporado; dez shell receberam logo/símbolo; login/registro receberam somente a aplicação da marca e regra de escala. Recursos SVG incorporados byte a byte; licenças/fonte/ícones anteriores preservados. Comparação com cópias locais do início da transformação comprovou **28 scripts idênticos**, todos com sintaxe válida por `node --check`; `<main>` dos doze arquivos permaneceu idêntico. Isso não compara com `main` do Git nem sobrescreve trabalho preexistente. Relatório: `.tmp/planejamento-marca-bloco8/reconciliacao.json`, backups `*-antes.html`.
5. **Chromium por HTTP local, movimento reduzido, 60 combinações:** 12 HTMLs × 1440/768/767/390/320 px, altura 900 px; abertura de drawer por botão nos HTMLs autenticados mobile. Sem imagem quebrada, overflow horizontal da página ou exceção JavaScript observada. Logo do shell 168 × 45, símbolo com natural 34 × 34 e caixa 32 × 32; acesso aproximadamente 240 × 64,281 px em 1440/768, oculto em 767/390/320. Capturas em `.tmp/planejamento-marca-bloco8/`: `login-{1440,768,767}.png`, `registro-{1440,768,767}.png`, `visao-geral-{1440,768,320}.png`. Leitura visual efetiva de login 1440, registro 768, trilho 768 e drawer 320; referências/plano aprovados via `question`.
6. Instrumentação inicial do navegador falhou ao tentar acessar módulos Node não disponíveis (`require` e import dinâmico); nenhum cenário aprovado nessas tentativas. Instrumento foi adaptado para usar somente `page`, sem alteração adicional de produto ou repetição de suíte.
7. `openspec validate fase-6-refino-visual --strict`: **passou**. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8`: **40/48**, janela 8.1–8.6, todas abertas; executado sem snapshot/Apply. `git diff --check`: **passou**.

**Limites:** inspeção somente de estados iniciais dos protótipos/Chromium em movimento reduzido, sem comparação integral das interações, Firefox/Safari, leitor de tela, teste real de `file://` ou pintura do favicon na aba do navegador. Não executar nem alegar nesta preparação preflight, Vitest, E2E produtivo, build, backend/integração ou scanner de segredos. O servidor HTTP próprio desta inspeção é encerrado antes da conclusão.

### Próxima sessão — comando exato

```text
/apply-bloco fase-6-refino-visual 8
```

Autorizar explicitamente somente 8.1–8.6, ler esta retomada e o planejamento vigente. Rodar `scripts/preflight.sh` sem `--subir` e `scripts/progresso-apply.sh fase-6-refino-visual --bloco 8 --snapshot` antes do código; revalidar os SVGs caso tenham mudado. Executar somente os testes dirigidos de shell/acesso, um build final, inspeção produtiva e scanner previstos em 8.4–8.6. Manter branch, exclusões e trabalho local; sem commit, push, PR, Sync ou Archive. Preservar 6.3/6.5 pendentes, registrar resultados reais e encerrar a sessão ao final do bloco.

## Bloco 7 — 29/11/2026 — Complemento implementado e verificado; gate humano pendente

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; trabalho preexistente preservado.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente, sem troca de modelo.
- **Autorização:** somente 7.1–7.6; sem commit, push, PR, Sync, Archive ou outro bloco.
- **Progresso:** **40/42 (95%)**; apenas **7.1–7.6** marcadas nesta sessão. **6.3/6.5 continuam abertas**. O bloco complementar não conclui F6/v1.
- **Decisões:** mantida revisão delimitada aprovada de assets finais em proposal/design/spec/tasks. Nenhuma decisão bloqueante nova. Histórico abaixo que afirma inexistência de bloco 7 foi superado pelo complemento aprovado; não foi reescrito.

### Implementado / arquivos afetados

- **7.1:** SVGs fornecidos validados por parser XML e inspeção estrutural/buscas somente leitura do explorador, sem scripts/eventos/referências externas/raster/DOCTYPE/entidades. Dimensões/viewBox 168 × 45 e 32 × 32. Cópias byte a byte em `app/frontend/public/{logo-vertice,favicon-vertice}.svg`, metadata preservada. Fontes e antigos `marca-vertice.svg`/`favicon.ico` intactos.
- **Hashes SHA-256 (origem = destino):** logo `eb8a8ddefcab1d06b90b0fc14c049d1da1447afb679a0d143415641553d37824`; favicon `f29b3e6aa8641a79765ce11c54e4a06d308347877289162386e490eb5868575c`.
- **7.2:** `app/frontend/src/app/shared/shell-cadastral.component.html` e `src/styles/shell-vertice.css`: nova logo expandida/mobile; imagem 32 × 32 substitui texto “vé” no trilho, com alternativa acessível, sem ação/foco novo ou assinatura duplicada. Mantidos handlers/geometrias/transições.
- **7.3:** `app/frontend/src/index.html`: título global `Vértice`, `/favicon-vertice.svg` com `image/svg+xml`. Buscas de rotas/serviços sem sobrescrita de título. Distribuição pelo `public/**/*` existente, sem dependência/configuração nova.
- **7.4:** somente specs existentes `app/frontend/src/app/shared/shell-cadastral.component.spec.ts` e `app/e2e/tests/shell-cadastral.spec.ts`: recursos/nome/dimensões/visibilidade, ausência do texto antigo, título/favicon carregados no acesso e rotas; assertions funcionais preservadas.
- **7.5:** build final e inspeção dirigida descritos abaixo; sem suíte visual nova.
- **7.6:** `app/docs/validacao-fase-6-refino-visual.md` e `app/docs/pr-fase-6-refino-visual.md`: F6-IN-01/09, inventário vigente, hashes/resultados/limites; `tasks.md` somente seis checkboxes desta janela; este registro de retomada.
- Marca editorial de login/registro, módulos, regras, backend, contratos, dependências, ferramentas, protótipos aprovados, `docs/prd.md` e `docs/tdd.md` não editados nesta sessão.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`: **passou**, aviso de working tree preexistente. Sem iniciar serviços ou instalar dependências.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 7 --snapshot`: **passou**, janela 7.1–7.6, 34/42; `.tmp/apply-bloco/fase-6-refino-visual-bloco-7.json`.
3. OpenSpec status/instructions Apply: schema `prototype-first`, planejamento completo e Apply `ready`, raiz local reconhecida; configuração lida. Não são testes/aceite.
4. Pelo `verificador`, uma vez `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts'`: **exit 0, 17 testes/1 arquivo, 28 s**; `.tmp/verificacao/20261129-140452-80308/front-testes.log`. Aviso JSDOM “Not implemented: navigation to another Document”, sem falha.
5. Pelo `verificador`, uma vez `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas'`: **exit 0, um selecionado/aprovado, 2m32s**; `.tmp/verificacao/20261129-140522-80620/e2e.log`. API/SQL Server reais pelo wrapper, sem suíte backend/integração separada. Nenhum teste falho/repetido, nenhuma alteração posterior de produto/spec.
6. `scripts/verificar.sh --front-build`: **exit 0, 12 s**, sem aviso de budget; inicial 348,29 kB, `.tmp/verificacao/20261129-140449-80226/front-build.log`. Executado após últimas mudanças produtivas, não repetido; resolve lacuna histórica de build posterior ao bloco 5.
7. `scripts/verificar.sh --segredos`: **exit 0**, nenhuma ocorrência no escopo do scanner, `.tmp/verificacao/20261129-140859-83540`. Não é auditoria universal de ignorados/não rastreados/histórico.
8. `git diff --check`: **passou**, sem saída, após mudanças produtivas e documentação de resultados.
9. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 7 --conferir`: **conferência aprovada**, 40/42, sem checkbox fora da janela; todas 7.1–7.6 marcadas. Mensagem “último bloco em andamento” permanece pelas tarefas humanas 6.3/6.5, não por falha de verificação do complemento.

Logs do verificador conferidos pelo agente principal. Não executados suíte completa, outros E2Es/jornadas, backend, integração ou `--tudo`. Context7 Angular consultado: 22.3.0 não indexada, documentação atual de assets públicos servida; configuração/build instalados confirmam a distribuição.

### Inspeção de apresentação / limitações

- Build produtivo servido por HTTP temporário próprio; Chromium headless em **oito combinações**: 1440 expandida/trilho, 768 trilho/expansão manual, 390/320 drawer; 768 trilho e 320 drawer também com movimento reduzido. Foco por Espaço, Enter/Escape/restituição, marca sem distorção/sobreposição com controle, sem overflow horizontal da página ou erro JS. Blocos 56/84/56, símbolo central na caixa útil e controle a 40 px (intervalo 8 px) preservados.
- `.tmp/verificacao/inspecao-bloco-7/medidas.json` e capturas. Leitura visual de 1440 expandida, 768 trilho/expandida, 390 drawer e 320 drawer reduzido. Login/sessão/consultas vazias interceptados somente no navegador nesta inspeção; não prova API/autenticação nem introduz mock produtivo. Servidor/navegadores próprios encerrados; instrumento temporário removido.
- Caixas externas preservadas: logo 168 × 45 e símbolo 32 × 32. Conteúdo visível medido com `getBBox()`: logo aproximadamente 99,654 × 17,739 em x=34,754/y=12,890; símbolo 23,492 × 13,872 em x=4,254/y=8,742. Não recortar/ampliar paths para preencher a caixa. Protótipos incorporam os mesmos SVGs; produto usa arquivo local/CSS compartilhado/título global por divergência aprovada.
- Acesso: título, MIME/link, HTTP 200 e decodificação 32 × 32 confirmados. Inspeção final em Chromium **com interface/perfil temporário novo**: símbolo pintado na aba ao lado de “Vértice”, lido visualmente em `aba-isolada.png`, evidência distinta de HTTP. Tentativas iniciais ficaram obstruídas/não localizaram janela; captura geral descartada, final contém somente janela própria. Cache habitual da usuária, Firefox/Safari e leitor de tela não certificados.
- Tentativas iniciais do instrumento dirigido falharam por seletor cujo nome muda ao alternar e medição durante transição; corrigido somente instrumento, sem falha produtiva demonstrada/repetição dos testes ou build.
- Observação fora do recorte: painel em 768 com sidebar manualmente expandida mostra texto dos cards próximo/sobreposto ao ícone. Nenhum módulo alterado para corrigi-lo; registrar para avaliação de escopo próprio, não declarar paridade integral dos módulos por esta inspeção.

### Encerramento / próxima ação

- **Passo seguinte: validação manual pela solicitante**, incluindo teclado, assets finais/aba no navegador habitual e avaliação do painel estreito. Passagem e aceite F6-01–F6-05 não presumidos; 6.3/6.5 continuam pendentes.
- Não existe bloco 8 no plano atual. Retomada dos gates do bloco 6 somente em **sessão nova**, depois de autorização explícita, com `/apply-bloco fase-6-refino-visual 6`. Qualquer bloco futuro também exige sessão nova/autorização e escopo previamente aprovado.
- “Pode seguir”, “próximo bloco” ou “já validei” nesta sessão não autorizam continuação. Sessão encerrada após este registro.
- **Estado real:** alterações locais sem commit, push, PR, merge, Sync, Archive ou publicação. Material local do PR não equivale a abertura/Ready for review.

## Bloco 6 — 29/11/2026 — Automação verificada; gate humano pendente

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`, preservada com trabalho preexistente.
- **Modelo e variante:** `openai/gpt-6.1-sol`; variante efetiva não informada, sem troca de modelo.
- **Autorização:** somente bloco 6, tarefas 6.1–6.6; sem commit, push, PR, Sync, Archive ou outro bloco.
- **Progresso:** **34/36 (94%)**. Marcadas somente **6.1, 6.2, 6.4, 6.6**; **6.3 e 6.5 pendentes** da passagem manual/aceite. Não declarar bloco/F6/v1 integralmente concluídos.
- **Decisões:** planejamento aprovado mantido, sem nova decisão de produto/contrato. URL 5285 antes ocupada estava sem resposta nesta sessão (curl exit 7); não houve encerramento de processo alheio ou mudança de reuso/isolamento.

### Realizado e arquivos afetados

- **6.1:** suíte produtiva executada uma única vez, com os dois títulos de protótipos excluídos e preservados. Quantidade e todos os títulos/aprovações/falhas/cobertura registrados em `app/docs/validacao-fase-6-refino-visual.md`.
- **6.2:** somente oito arquivos E2E existentes alterados: `app/e2e/suporte/devolucao.ts` e `app/e2e/tests/{acesso,grupos-planos,historico-devolucao,jornada-cadastros,pessoas,precos-servicos,shell-cadastral}.spec.ts`. Corrigidos nomes/contextos/capitalização atuais, botões sem prefixo textual decorativo, navegação Locações com drawer mobile, classe do ID de plano e seletor nomeado da consulta.
- **Acesso:** limite global passou de 90 para 180 s, sem relaxar assertions. Trace lido pelo agente principal com ZIP/JSON mostrou primeiro goto de 26,104 s; timeout global esgotado e snapshot final com indicadores esperados. Não presumida perda de sessão.
- **J-05:** trace mostrou o seletor genérico de diálogo acionando o botão da confirmação anterior fechada ainda em saída visual, enquanto a consulta estava modal. Restrito ao nome acessível `Locação ${id}`, sem alterar produto, expectativa de foco ou transições.
- **6.3:** cobertura automatizada real registrada por título/ações, distinguindo o que 6.1 não atingiu e as passagens posteriores. Checkbox conservadoramente aberto porque a passagem manual da solicitante ainda não ocorreu; não transformar automação em aceite humano.
- **6.4:** inventário de páginas/abas/estados/Lucide, títulos persistentes, shell vigente e F6-IN-02/08/09/10 consolidados na documentação em `app/docs/`, usando código, inspeções e execuções existentes. Evidências produtivas e de protótipos separadas; lacunas explicitadas.
- **6.5:** aceite local F6-01–F6-05 não obtido. Não solicitado aceite antecipado nem presumida aprovação.
- **6.6:** material local do PR em `app/docs/pr-fase-6-refino-visual.md`, preservando seções do template, rastreabilidade, resultados, riscos e gates de abertura. Preparado não significa PR aberto/Ready for review.
- Nenhum código produtivo, spec Vitest, backend, contrato, regra, dependência, ferramenta, HTML aprovado, `docs/prd.md` ou `docs/tdd.md` editado nesta sessão. Alterações anteriores preservadas. Leitura dos exploradores foi insumo, não revisão humana.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`: **passou**, aviso de working tree preexistente; nenhum serviço iniciado ou dependência instalada.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --snapshot`: **passou**, 30/36; janela exclusiva 6.1–6.6 em `.tmp/apply-bloco/fase-6-refino-visual-bloco-6.json`.
3. OpenSpec list/status/instructions apply: raiz local reconhecida, schema `prototype-first`, Apply `ready`; evidências de configuração, não teste/aceite.
4. Pelo `verificador`, `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'`: **exit 1, 26m28s, 28 selecionados, 16 passaram/12 falharam/zero pulados**. Log `.tmp/verificacao/20261129-121846-21721/e2e.log`. O comando excedeu 1.200 s no executor e concluiu em background, sem polling ou repetição automática.
5. Após correções reais, `scripts/verificar.sh --e2e --grep` restrito aos **12 títulos falhos**, pelo `verificador`: **exit 1, 8m21s, nove passaram/três falharam/zero pulados**. Expressão completa efetivamente executada na linha 3 de `.tmp/verificacao/20261129-124744-38423/e2e.log`; relação dos títulos na consolidação. Os 16 aprovados não repetidos.
6. Após novas correções apenas dos dois specs remanescentes, `scripts/verificar.sh --e2e --grep 'grupos e três planos por teclado, recriação com novo ID e isolamento A/B$|J-05 final e ocultação preservados, foco e resposta (confirmada|perdida) em (1440|390)px$'`: **exit 0, 2m12s, três selecionados/três aprovados/zero pulados**. Log `.tmp/verificacao/20261129-125851-45933/e2e.log`, também conferido pelo agente principal. Os nove recém-aprovados não repetidos.
7. `scripts/verificar.sh --segredos`: **passou**, exit 0 em `.tmp/verificacao/20261129-122003-22756` e, após alterações reais nos testes, `.tmp/verificacao/20261129-125857-46102`. Escopo do scanner, não auditoria universal de não rastreados/ignorados/histórico.
8. Após marcar somente quatro tarefas deste bloco, `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --conferir`: **passou**, 34/36, sem checkbox fora da janela. Bloco permanece em andamento pelo gate humano, não por falha automatizada remanescente.

**Consolidado:** os **28 títulos produtivos tiveram passagem em execuções distintas (16 + nove + três)**. A execução inicial não foi verde. Dois protótipos não executados. Sem nova suíte/arquivo Playwright, Vitest, build extra, backend, integração, `--tudo` ou nova inspeção visual nesta sessão.

### Cobertura e limites

- Acesso/painel: registro/login A/B, CORS, credencial inválida/foco, memória, dados/tabela/links reais, cinco larguras; repetição completou logout/recargas/isolamento da outra empresa.
- Frota/detalhe/foto e contratação: 16 títulos aprovados na execução inicial não repetidos; campos do detalhe/fallback/retorno/filtros/agrupamento/CRUD/foto privada e J-03/recuperação/conflito/reautenticação passaram nos respectivos recortes.
- Repetição completou degradação real de foto, J-04 desktop/mobile, devolução incerta, J-02 A/B, pessoas/preços e shell; repetição final completou recriação de plano com ID novo/isolamento/foco e J-05 confirmado/perdido/reconciliação/ocultos.
- Não há build produtivo registrado após alterações do bloco 5. Build verde do bloco 4 é anterior; compilação do E2E em desenvolvimento não substitui esse gate. Lacuna registrada sem executar escopo extra proibido nesta sessão.
- Inspeções históricas somente Chromium, parte com fixtures exclusivas de navegador. Sem certificação integral de estados, Firefox/Safari, leitor de tela ou fallback real em navegador sem suporte às transições discretas. Não usar provas dos HTMLs para suprir lacunas da aplicação.

### Encerramento e retomada

- **Passo seguinte: validação manual pela solicitante**, especialmente teclado nas jornadas e aceite local F6-01–F6-05, conhecendo as lacunas acima. 6.3/6.5 continuam pendentes; nenhuma aprovação presumida.
- Não existe bloco 7 nesta change. Retomar apenas o gate pendente do **próprio bloco 6**, em **sessão nova**, com autorização explícita e `/apply-bloco fase-6-refino-visual 6`; não repetir testes já aprovados sem mudança posterior.
- “Pode seguir”, “próximo bloco” ou “já validei” nesta sessão não autorizam continuação. Outro bloco só pode existir em sessão nova e depois de autorização explícita.
- **Estado real:** alterações locais sem commit, push, abertura de PR, merge, Sync, Archive ou publicação. Material do PR não está apto à abertura antes dos gates. Sessão encerrada, sem continuação.

## Bloco 3 — 29/11/2026 — Reinvocação encerrada sem nova implementação

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; alterações preexistentes preservadas.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente, sem troca de modelo.
- **Autorização:** somente o bloco 3; sem commit, push, PR ou continuação de outro bloco.
- **Progresso encontrado e preservado:** **30/36 (83%)**, com **3.1–3.6 já concluídas** antes desta sessão. Nenhum checkbox alterado.
- **Tarefas do bloco:** totais reais (3.1), barras por grupo (3.2), retornos/atrasos em São Paulo (3.3), tabela de contratos (3.4), estados e ícones (3.5), testes dirigidos e adaptação do E2E existente (3.6).
- **Decisões:** mantidas as decisões documentadas no fechamento original do bloco 3; nenhuma nova decisão ou aprovação presumida.
- **Implementado nesta sessão:** nada; snapshot orientou registrar a retomada e encerrar. Código, testes, `tasks.md`, PRD e TDD não foram editados nesta reinvocação.

### Verificações efetivamente executadas nesta sessão

1. `scripts/preflight.sh`: **passou**, com um aviso de working tree preexistente. Nenhum serviço iniciado ou dependência instalada.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 3 --snapshot`: **passou**, 3.1–3.6 já marcadas, 30/36; snapshot `.tmp/apply-bloco/fase-6-refino-visual-bloco-3.json`.
3. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 3 --conferir`: **passou**, bloco concluído, sem alteração de checkbox fora da janela.

Não foram repetidos Vitest, E2E ou build: o fechamento original abaixo registra 17 testes dirigidos e um E2E aprovados, e esta sessão não alterou o código correspondente. Esses resultados são históricos, não novas execuções. Nenhum teste de outro bloco executado.

### Pendências e encerramento

- **Passo seguinte: validação manual pela solicitante** do painel, indicadores, tabela, estados responsivos e teclado; não equivale a aceite humano já obtido.
- O estado histórico dos demais blocos e seus bloqueios permanece preservado, sem trabalho sobre eles nesta sessão. Não reiniciar automaticamente o bloco 4, que também já consta como concluído no histórico.
- Qualquer próximo bloco exige **sessão nova e autorização explícita**, com `/apply-bloco fase-6-refino-visual <próximo>` correspondente ao estado real. Mensagem de continuação nesta sessão não autoriza outro bloco.
- **Estado real:** somente este registro atualizado; sem commit, push, PR, Sync, Archive, merge ou publicação.

## Bloco 6 — 29/11/2026 — Apply encerrado com bloqueio

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; working tree preexistente dos blocos anteriores preservado.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. Sem troca de modelo.
- **Autorização:** implementar somente o bloco 6, tarefas 6.1–6.6. Sem commit, push, PR, Sync, Archive ou continuação nesta sessão.
- **Progresso:** **30/36 (83%)**, sem novos checkboxes marcados. Bloco **não concluído**.
- **Decisões do kickoff:** mantidas; nenhuma nova decisão de produto ou contrato tomada.

### Bloqueio e estado das tarefas

- **6.1:** o `verificador` executou uma única vez `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'`. A inicialização falhou porque `http://127.0.0.1:5285/health` já estava em uso. Exit 1, duração informada de 1 s; log `.tmp/verificacao/20261129-121139-17381/e2e.log`, confirmado por leitura pelo agente principal.
- **Seleção e cobertura reais:** o log não informa quantidade nem títulos selecionados. Nenhum teste executado; nenhum resultado individual aprovado, falho ou pulado registrado. Não atribuir cobertura desta tentativa a acesso, cadastro, painel, detalhe, contratação ou devolução. O filtro solicitado chegou ao Playwright; não houve execução dos testes históricos de protótipos nem alteração deles.
- **6.2:** não há falha de teste individual para corrigir/repetir. Não foi encerrado nem investigado por tentativa e erro o servidor preexistente, não foi alterado `reuseExistingServer` e não foi repetida a suíte. Liberar a URL ou mudar a política de execução depende de resolução/autorização fora desta execução delimitada; não equivale a uma correção visual dentro de `app/`.
- **6.3:** pendente a cobertura da execução produtiva efetiva. A passagem manual de teclado pela solicitante continua pendente antes de 6.5; evidências históricas dos blocos 2–5 não foram transformadas em resultados novos.
- **6.4:** executado somente o scanner de segredos previsto, aprovado. Consolidação integral do inventário/paridade e do resultado produtivo permanece pendente em razão da interrupção. As inspeções e limitações dos blocos anteriores continuam registradas abaixo, sem nova suíte visual ou inspeção nesta sessão.
- **6.5:** aceite local contra F6-01–F6-05 não obtido. Não se declara conclusão da F6 ou da v1.
- **6.6:** material do PR não concluído; template lido, mas não substitui as evidências e gates pendentes. Nenhum PR aberto.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`, sem `--subir`: **passou**, um aviso de working tree preexistente. SQL Server já saudável; nenhum serviço iniciado, dependência instalada ou configuração alterada. O preflight aprovado não demonstrava disponibilidade da URL HTTP do E2E.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --snapshot`: **passou**, janela exclusiva 6.1–6.6 em 30/36; snapshot `.tmp/apply-bloco/fase-6-refino-visual-bloco-6.json`.
3. OpenSpec `list --json`, `status --change fase-6-refino-visual --json` e `instructions apply --change fase-6-refino-visual --json`: raiz local reconhecida, schema `prototype-first`, Apply `ready`. São evidências de configuração/planejamento, não testes nem aceite.
4. Comando E2E exato de 6.1, pelo `verificador`: **bloqueado na inicialização**, conforme log acima. Nenhuma repetição.
5. `scripts/verificar.sh --segredos`: **passou**, exit 0, 1 etapa, nenhum segredo encontrado pelo escopo do script; diretório `.tmp/verificacao/20261129-121207-17722`. Não representa auditoria universal de arquivos não rastreados ou de histórico.
6. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 6 --conferir`: **passou**, 30/36, sem checkbox alterado fora do bloco; bloco ainda em andamento.

Não executados Vitest (bloco 5 verde e nenhum spec editado), build extra, backend, integração, `--tudo`, nova suíte/arquivo Playwright ou teste de protótipo. Nenhuma edição em código, teste, configuração da aplicação, `tasks.md`, PRD ou TDD nesta sessão; somente este registro de retomada alterado pelo agente principal.

### Fechamento e próxima ação

- **Bloqueio prioritário:** resolver com o responsável o uso preexistente da URL `http://127.0.0.1:5285/health`, sem encerrar processos alheios nem contornar isolamento da suíte. Uma nova tentativa de 6.1 exige autorização explícita em sessão nova; a invocação desta sessão já ocorreu e não gerou seleção/resultados individuais.
- **Próximo passo de aceite: validação manual pela solicitante**, incluindo teclado, após resolver o bloqueio e obter as evidências automatizadas pendentes. Não presumida aprovação da aplicação.
- Retomar **o próprio bloco 6**, não um bloco 7: abrir sessão nova, ler este registro e executar `/apply-bloco fase-6-refino-visual 6` com autorização explícita para a nova tentativa bloqueada. Nenhum outro bloco existe nesta change; “pode seguir”, “próximo bloco” ou “já validei” nesta sessão não autorizam continuação.
- **Estado real:** alterações locais anteriores preservadas, sem commit, push, PR, merge, Sync, Archive ou publicação. Não foi implementada correção para um teste que não chegou a executar.

## Bloco 5 — 29/11/2026 — Apply encerrado

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; working tree preexistente dos blocos anteriores e arquivos locais preservados.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. Sem troca de modelo.
- **Autorização:** pedido explícito para implementar apenas o bloco 5, tarefas 5.1–5.6. Sem autorização de commit, push, PR ou continuação nesta sessão.
- **Decisões do kickoff:** mantidas. Nenhuma decisão bloqueante nova; serviços existentes suficientes, sem uso da exceção de leitura backend DT-33.
- **Progresso:** **30/36 (83%)**. Somente 5.1–5.6 marcadas nesta sessão, depois da verificação; conferência do snapshot aprovada.

### Implementação e arquivos afetados

- **5.1:** `app/frontend/src/app/features/frota/grupos-planos.component.ts/.html`: cabeçalho compacto com Layers, abas existentes, cards com cabeçalho sálvia/corpo branco, modalidades verticais integradas/separadores, preços subordinados de 20 px e principais de 32 px. Planos com ações no header, badge de configuração, ausência tracejada e zero explícito. Preservados nomes específicos de edição/configuração/exclusão, IDs, ETag e formulários.
- **5.2:** `features/pessoas/pessoas.component.ts/.html`: título e breadcrumb derivados do mesmo `tituloPagina`, com Clientes/Condutores/Vínculos PF–PJ. Queries suportadas, fallback e marcador interno de Vínculos preservados. Seletor `#filtro-cliente` usa `PessoasService.listarCondutores(page, clienteId)` existente, reinicia página na troca e conserva filtro ao paginar/trocar aba; sem busca, tipo ou endpoint novo. Tabelas com região rolável nomeada/focável; Editar/Excluir usam os primitivos. Segmentado PF/PJ e drawer recebem a pele, sem alterar validações/documentos protegidos.
- **5.3:** `features/precos/precos.component.ts/.html`: tabela de taxas com ações lado a lado também no mobile; seguros com formulário separado e cards somente de leitura; combustíveis com resumo/preço, histórico existente e ação no rodapé, primeiro preço claro. Anatomia/badges/cores compartilhados com planos, zero separado de ausência, sem novos botões nos seguros ou mutações no histórico.
- **5.4:** `features/locacoes/alugueis.component.ts/.html`: cabeçalho compacto com FileText e contexto existente. Grade de filtros 4/2/1, ações na linha inferior com separador e ordem preservada; checkbox nativo `Incluir Ocultos`, `Limpar Filtros` e `Aplicar Filtros`. Checkbox de 48 px com seleção/foco, sem substituir semântica. Editar da lista e Editar contrato da consulta usam o primitivo; Consultar/Registrar devolução/Ocultar conservam função e disposição vertical da lista.
- **5.5:** `features/locacoes/contratacao-locacao.component.ts/.html`: breadcrumb, FilePlusCorner, cabeçalho 16/8/16 px, retorno secundário à direita/abaixo no mobile, status e avisos existentes. Pele de seções numeradas, estimativa, seleção de plano e campos, sem novo passo, cálculo, ordenação dos campos ou alteração de guard/congelamento.
- **5.6:** `features/locacoes/devolucao-locacao.component.ts/.html`: título persistente com RotateCcw; retorno secundário com ArrowLeft, mínimo de 248 px no desktop, 48 px de altura, destino e bloqueio existentes. Formulário/prévia em `1.04fr/.96fr`, gap 24 px a partir de 1024 px; uma coluna abaixo, formulário antes da prévia. Caução, confirmação, recuperação incerta, reautenticação, final e consulta final conservam contratos.
- **Integração comum:** novo `app/frontend/src/styles/modulos-vertice.css`, importado por `src/styles.css`, reutiliza fundação/shell sem modificá-los. Drawers de grupos/pessoas/preços com header/footer separados e corpo rolável; quebra dos campos corrigida também em 640–767 px. Abas revelam foco por rolagem local no teclado. Retry explícito foca título persistente antes de substituir seu botão; carga automática não ganha esse foco.
- **Ícones:** Layers; CalendarDays/Gauge/Infinity nas modalidades; Users; BadgeDollarSign; ShieldCheck; Fuel; FileText; FilePlusCorner; RotateCcw. Plus/Pencil/Trash2/X/ArrowLeft/ArrowRight nas ações pertinentes; decorativos. Títulos 32 × 32 px em `#B8CABD`, inclusive ao mudar texto/aba.
- **Specs alterados nesta sessão:** `grupos-planos.component.spec.ts`, `pessoas.component.spec.ts`, `precos.component.spec.ts` e `alugueis.component.spec.ts`. Cobertura adicional de contexto/query reutilizada/clique/teclado circular/Home/End/painéis, filtro de condutor/paginação, zero/ausência, configuração/ações e checkbox/aplicação/limpeza; seletor do retorno da contratação adaptado à posição autorizada.
- **Rastreabilidade:** 5.1–5.6, F6-IN-01/03/05/06/07/08/10 e reuso de F6-IN-02/09; recorte F6-01/04/05, RF-04/05/08/09/11–17, RNF-04, CA-02/04/05/11 e DT-02/14/24/27/32/33. Não representa aceite integral desses requisitos, conclusão da F6 ou da v1.

### Verificações efetivamente executadas

1. `scripts/preflight.sh`, sem `--subir`: **passou**, um aviso de working tree preexistente. Nenhum serviço Docker iniciado, instalação ou mudança de configuração.
2. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 5 --snapshot`: **passou**, 24/36, janela exclusiva 5.1–5.6; `.tmp/apply-bloco/fase-6-refino-visual-bloco-5.json`.
3. OpenSpec `list --json`, `status --change fase-6-refino-visual --json` e `instructions apply --change fase-6-refino-visual --json`: raiz local reconhecida, schema `prototype-first`, Apply `ready`. Não equivalem a aprovação humana nem teste da aplicação.
4. **Uma única execução**, pelo `verificador`: `scripts/verificar.sh --front --include 'src/app/features/frota/grupos-planos.component.spec.ts' --include 'src/app/features/pessoas/pessoas.component.spec.ts' --include 'src/app/features/precos/precos.component.spec.ts' --include 'src/app/features/locacoes/*.component.spec.ts'`: **104 testes / 6 arquivos aprovados**, exit 0, 1m43s; `.tmp/verificacao/20261129-100954-141558/front-testes.log`. Nenhuma repetição e nenhuma edição produtiva posterior.
5. `scripts/progresso-apply.sh fase-6-refino-visual --bloco 5 --conferir`: **passou**, bloco concluído em 30/36, sem checkbox fora da janela relativo ao snapshot.

Não executados build de produção, `--front-build`, suíte E2E/Playwright, backend, integração, suíte completa, scanner de segredos ou testes de outro bloco por iniciativa do agente. O pedido explícito desta sessão limitou a verificação ao comando escrito em 5.6; a instrução genérica de build não foi usada para criar execução extra.

### Inspeção de apresentação — evidência separada

- Aplicação Angular em servidor de desenvolvimento temporário, Chromium instalado do projeto, sem nova suíte/arquivo E2E. Consultas/login interceptados **somente no navegador**, com fixtures sintéticas; estados calculado/desatualizado/incerto/reautenticação da devolução expostos por instrumentação local dos signals. Nenhum mock ou recurso de inspeção entrou no produto. Não comprova API, autenticação real, cálculo ou persistência.
- Primeira inspeção: **64 combinações**, sem overflow horizontal ou erro JS. Revisão somente leitura do `explorador` apontou seis ajustes de paridade: drawers/rolagem, campos abaixo de 768 px, ações verticais da lista, botão de retorno da contratação, padding/painel dos planos e segmentado PF/PJ. Corrigidos antes da inspeção final e dos testes; segunda leitura independente não encontrou impedimento concreto nesse recorte.
- **Inspeção final: 86 combinações**: grupos, planos, clientes, condutores, taxas, seguros, combustíveis, aluguéis, nova/edição e devolução inicial × 1440/1100/1024/768/640/390/320 px; Vínculos em 1440/320; devolução calculada em 1440/390/320, desatualizada e incerto+reautenticação em 1440/320. Movimento reduzido em 320 px. **Sem overflow horizontal da página ou erro JavaScript** nessas combinações.
- Medidas finais em `.tmp/verificacao/inspecao-bloco-5/medidas.json`: todos os cabeçalhos medidos com 16 px após breadcrumb, 8 px antes da descrição, ícone 32 × 32/cor exata e respiro externo 40/32 px. Devolução em 1440: colunas 557,438/514,562 px; em 1024: 445,109/410,891 px, mantendo 52%/48%. Em 768 e abaixo, uma coluna. Filtros medidos com quatro colunas iguais em 1440, duas em 1100/1024/768 e uma em 640/390/320.
- Drawers de grupo/cliente/taxa em **320 × 480 px**: corpo `overflow-y:auto`, footer em y=480, sem overflow horizontal do diálogo; abertura por Enter, Escape e restituição de foco ao acionador conferidos. Checkbox nativo dos ocultos acionado por **Espaço real**, seguido de aplicação e limpeza; marcação/desmarcação conferidas. No spec JSDOM, a limitação da ação padrão de Espaço é declarada, não apresentada como prova de navegador.
- Capturas na mesma pasta; leitura visual de grupos 1440, planos 320, aluguéis 320, seguros 1440, combustíveis 320, nova locação 1440, devolução calculada 1440 e incerto/reautenticação 320. Valores/títulos longos sintéticos e zero/ausência usados na apresentação. Sem certificação visual exaustiva de todos os estados, Firefox/Safari ou leitor de tela.
- Uma tentativa inicial de inspeção encontrou conexão recusada após o primeiro servidor temporário atingir o timeout de 120 s; nenhum cenário dessa tentativa foi aprovado. As inspeções concluídas usaram processo próprio com encerramento no `finally`. Servidores/navegadores encerrados; instrumento temporário `app/inspecao-bloco5.cjs` removido. Nenhum processo de outro trabalho encerrado.
- Angular/Lucide consultados pelo Context7: versões 22.3.0/1.77.0 não indexadas, documentação atual retornada. Exports locais e compilação de desenvolvimento/testes confirmaram os imports usados; sem dependência instalada/atualizada. Compilação do servidor não é build produtivo.
- As últimas edições após a inspeção geométrica foram somente continuidade de foco dos retries, exercitadas na execução dirigida posterior; não mudaram as grades medidas.

### Fechamento e próxima ação

- **Próximo passo: validação manual pela solicitante**, incluindo cards/abas, filtro de condutores, filtros de aluguéis, drawers, contratação/edição/devolução e teclado. Não presumida aprovação da aplicação ou aceite F6.
- Após validação e autorização explícita, abrir **sessão nova** e executar `/apply-bloco fase-6-refino-visual 6`. Não continuar outro bloco nesta sessão, mesmo com “pode seguir”, “próximo bloco” ou “já validei”.
- **Estado real:** alterações locais sem commit, push ou PR; sem Sync/Archive, merge ou publicação. `docs/prd.md`, `docs/tdd.md`, backend, serviços/contratos remotos, dependências, ferramentas, HTMLs aprovados e trabalho preexistente preservados. Nenhuma tarefa do bloco seguinte iniciada ou adiantada.

## Bloco 4 — 29/11/2026 — Apply encerrado

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`; alterações anteriores dos blocos 1–3 e arquivos locais preservados.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. O comando declara `#high`; sem troca de modelo.
- **Autorização:** `/apply-bloco fase-6-refino-visual 4`, com pedido posterior de retomar a mesma execução. Somente 4.1–4.6; nenhum outro bloco, commit, push ou PR autorizado.
- **Progresso:** **24/36 (67%)**. Somente os seis checkboxes 4.1–4.6 marcados nesta execução, após verificações; snapshot e conferência aprovados.
- **Decisões do kickoff:** mantidas; nenhuma nova decisão bloqueante. Consultas existentes atendem cadastro, nome do grupo e foto, conforme inspeção principal e `explorador`. Sem uso da exceção backend DT-33.

### Implementado e arquivos afetados

- **4.1/4.2:** `app/frontend/src/app/features/frota/veiculos.component.ts/.html`: cabeçalho compacto, filtros, card de frota, tabela única com grupos em `tbody`/cabeçalho `scope="rowgroup"`, região rolável nomeada/focável, contagens e paginação. Disponibilidade real combinada com grupo e página; mudar filtro reinicia na página 1. Limpar remove grupo/disponibilidade e conserva agrupamento. Nenhum `aluguelEmEdicaoId` enviado.
- **4.3:** nova rota lazy `/veiculos/:id` protegida pelo `authGuard` existente em `app.routes.ts`; `features/frota/veiculo-detalhe.component.ts/.html` usa shell compartilhado, consulta cadastral existente e grupos existentes. Apresenta os nove campos do HTML, sem formulário, mutações ou editor de foto reutilizado. O nome do grupo é corrente; grupo não localizado conserva seu ID, sem nome fabricado. Falha da consulta auxiliar também informa erro de carregamento, sem apresentar leitura incompleta como sucesso.
- **Foto privada:** somente `lerFoto(id)` autenticado, nunca `foto.caminho`; URL temporária do Blob validado, revogada ao substituir, falhar decodificação, mudar registro, destruir ou encerrar sessão. Respostas tardias descartadas. Ausência, carregamento e falha de foto distintos; falha só de imagem preserva cadastro e permite repetir apenas sua leitura.
- **4.4:** cadastro/edição/envio opcional continuam no drawer existente, sem modificar protocolo, ETag, validação, resultado parcial, recuperação incerta ou coordenação de envio. Preservados IDs, nomes acessíveis, campos, `.overflow-y-auto` e foco. Drawer limitado a 560 px/viewport, Fechar/Salvar no primitivo de 48 px; foto pode continuar ausente.
- **4.5:** estados da lista/detalhe e ícone CarFront persistente em `#B8CABD`, 32 × 32 px; Lucide Plus/Eye/Pencil/Trash2/X/ArrowLeft nas ações. Editar/Excluir usam primitivos e respeitam ocupação retornada pelo servidor; Visualizar permanece disponível. Retry/paginação da lista focam imediatamente o título persistente, sem roubar novamente o foco ao concluir a resposta.
- **Estilos:** novo `app/frontend/src/styles/frota-vertice.css`, importado em `src/styles.css`, reutilizando tokens/primitivos sem alterar o shell ou outros módulos.
- **4.6:** ampliado `veiculos.component.spec.ts`, criado `veiculo-detalhe.component.spec.ts` e adaptado somente o E2E existente `app/e2e/tests/veiculos.spec.ts` para detalhe por teclado e agrupamento na tabela. Nenhum arquivo/suíte E2E novo; componentes/specs de foto existentes não precisaram mudar neste bloco.
- **Rastreabilidade:** 4.1–4.6, F6-VE-01–03, F6-IN-01/02/05/07/08/09/10, RF-06/07, RNF-04, CA-03/11, DT-02/11/14/24/28/32 e recorte F6-03. Não representa aceite integral de todos esses requisitos nem conclusão da F6/v1.

### Verificações efetivamente executadas

- `scripts/preflight.sh`, sem `--subir`: passou, um aviso de working tree preexistente. Nenhuma dependência instalada, serviço iniciado ou configuração alterada.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 4 --snapshot`: passou em 18/36; janela exclusiva 4.1–4.6, snapshot `.tmp/apply-bloco/fase-6-refino-visual-bloco-4.json`.
- OpenSpec `list`, `status` e `instructions apply --change fase-6-refino-visual --json`: raiz local reconhecida, schema `prototype-first`, estado `ready`. Após marcação, instruções confirmaram seis tarefas do bloco concluídas e 24/36; isso não constitui aprovação humana.
- Pelo `verificador`, `scripts/verificar.sh --front --include 'src/app/features/frota/*.component.spec.ts'`: **76 passaram / 1 falhou, quatro arquivos**, exit 1; `.tmp/verificacao/20261129-094530-126161/front-testes.log`. Falha no teste de concorrência do detalhe: a assertion antecedia a recomposição assíncrona do título novo. Corrigida sincronização explícita, sem enfraquecer a proteção contra resposta antiga.
- Repetição apenas do spec alterado: `scripts/verificar.sh --front --include 'src/app/features/frota/veiculo-detalhe.component.spec.ts'`: **12 passaram**, exit 0; `.tmp/verificacao/20261129-094721-127836/front-testes.log`.
- Após ajuste produtivo real de continuidade de foco/drawer e teste adicional, `scripts/verificar.sh --front --include 'src/app/features/frota/veiculos.component.spec.ts'`: **26 passaram**, exit 0; `.tmp/verificacao/20261129-095044-129612/front-testes.log`. Foto/grupos já verdes não foram repetidos. Cobertura final do recorte: 78 casos únicos em quatro arquivos, distribuídos entre essas execuções; não somar contagens sobrepostas.
- `scripts/verificar.sh --front-build`, pelo `verificador`: primeiro build passou (`20261129-094530-126171`); após as mudanças produtivas acima, **build final passou**, exit 0, sem aviso de budget; `.tmp/verificacao/20261129-095044-129614/front-build.log`, inicial 341,30 kB. Nenhuma edição produtiva posterior.
- `git diff --check`: passou após as últimas edições produtivas e novamente antes do fechamento das tarefas. Angular/Lucide consultados via Context7; versões 22.3.0/1.77.0 não indexadas, documentação atual retornada; imports efetivos conferidos pelo build instalado, sem atualizar dependências.

### E2E — resultado e limites reais

1. `scripts/verificar.sh --e2e --grep "frota sem foto|cadastro com foto|gate CA-01|foto privada|foto:"`: **9 selecionados, 8 passaram / 1 falhou**, exit 1, 4m20s; `.tmp/verificacao/20261129-094529-126125/e2e.log`. Seleção real: três cadastros com foto (sucesso 1440/falha 390/perdida 720), gate CA-01/03, três paridades do editor (1440/390/720), resposta perdida/reconciliação e frota sem foto.
2. A paridade 1440 falhou por timeout buscando `#selecionar-foto`; snapshot estava no login. Trace registra navegação documental adicional a `/veiculos` às 15:47:09 UTC e reinicialização Angular/Vite, perdendo a sessão apenas em memória. Houve edição de spec durante essa primeira execução; recarga do servidor de desenvolvimento é compatível com a evidência, não foi demonstrada falha de autenticação da aplicação.
3. Depois dos ajustes reais de foco e geometria do drawer, sem novas edições da aplicação/specs durante a execução, `scripts/verificar.sh --e2e --grep "foto privada real e paridade do editor|frota sem foto"`: **4 passaram**, exit 0, 1m28s; `.tmp/verificacao/20261129-095043-129577/e2e.log`. Repetição limitada ao teste falho e aos cenários cujo editor/lista mudou; cadastro, gate e reconciliação já verdes não foram repetidos.

Os nove títulos previstos tiveram passagem, distribuída entre as duas execuções; não apresentar a primeira invocação como integralmente verde nem somar repetições como cenários novos. SQL Server e armazenamento privado local reais pelo wrapper seguro; nenhuma suíte backend/integração separada.

Cobertura real do E2E de frota: cadastro sem foto, validação, duplicidade, edição, grupo/vazio/agrupamento/exclusão por teclado; abertura real de `/veiculos/:id`, leitura dos campos, ausência explícita de foto, ausência de formulário no detalhe e retorno por teclado. Fotos existentes exercitaram envio/remoção/Blob/resultado parcial/reconciliação/conflito/leitura indisponível e bloqueios, além de APIs reais A/B/anônimo/URL externa/revogação. Não atribuir aos E2Es todos os estados do novo detalhe: concorrência, logout/limpeza e falha só de foto estão no seu spec dirigido.

### Inspeção de apresentação e revisão

- Build produtivo servido por HTTP temporário, Chromium instalado: **50 combinações** (lista normal/vazia/erro/carregamento e detalhe sem foto/com foto/falha de foto/erro/indisponível/carregamento × 1440/1100/768/390/320 px). Medidas/capturas em `.tmp/verificacao/inspecao-bloco-4/medidas.json`: sem overflow da página ou erro JS, 16/8 px internos, ícone 32 × 32/cor exata e respiro 40/32 px. Movimento reduzido/tela de 480 px em 320; demais alturas 900 px.
- Após o build final, inspeção adicional de drawer em **1440/768/390/320 px**, `.tmp/verificacao/inspecao-bloco-4/drawer-final.json`: largura 560/560/390/320, sem overflow do diálogo, Fechar/Salvar com 48 px/padding horizontal 20, footer na viewport. Agrupamento por Espaço, foco/rolagem local da tabela, abertura por Enter, foco inicial, Tab contido, Escape/restituição e foco imediato do retry conferidos.
- Essas inspeções interceptaram login/consultas com fixtures **somente no navegador**, para apresentar os estados. Não são evidência de API/autenticação nem mocks incorporados ao produto; os E2Es reais são separados. Servidores HTTP temporários e navegadores encerrados.
- Leitura visual das capturas de lista 1440/320 e detalhe 390. Captura inicial do drawer 1440 pegou sua transição de opacidade; referências finais recapturadas após `opacity=1`: `drawer-final-estavel-1440.png` e `drawer-final-estavel-390.png`, inspecionadas visualmente; drawer 320 com movimento reduzido também lido.
- Comparação dirigida com `veiculos-lista.html`, `veiculo-detalhe.html` e padrão `listagem-drawer.html`. Adaptações produtivas: CSS/fonte/Lucide compartilhados, UUIDs/dados/ETag reais, campos/ajudas/gates de foto existentes; agrupamento conserva checkbox nativo e rótulo Grupo existente, disponibilidade também nativa; Visualizar/paginação com alvo mínimo 44 px em vez dos 36 px demonstrativos. Sem banner, seletor de revisão, gravação simulada ou ilustração fictícia no lugar de foto real.
- Relatório somente leitura do `explorador` foi insumo, não revisão humana: problemas de foco/drawer corrigidos e verificados. Dependência da consulta de grupo mantém erro explícito se falhar; não há nome fictício nem nova leitura backend. Não executados teste de protótipo, jornadas completas, shell/acesso, suíte total, backend/integração isolados, scanner de segredos (sem commit/PR), Firefox/Safari ou leitor de tela.

### Fechamento e próxima ação

- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 4 --conferir`: **passou**, bloco 4 concluído em 24/36, sem checkbox fora da janela em relação ao snapshot. Nenhum outro bloco iniciado ou adiantado.
- **Próximo passo: validação manual pela solicitante** da lista/filtros/agrupamento/detalhe/foto/drawer e teclado nas larguras desejadas. Não presumida aprovação da aplicação ou aceite F6.
- Após validação e autorização explícita, abrir **sessão nova** para `/apply-bloco fase-6-refino-visual 5`. Não continuar outro bloco nesta sessão.
- **Estado real:** alterações locais sem commit, push ou PR; sem Sync/Archive, merge ou publicação. PRD/TDD, backend, dependências, ferramentas, HTMLs aprovados e alterações preexistentes preservados.

## Bloco 3 — 29/11/2026 — Apply encerrado

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`, preservada; working tree já continha preparação e blocos 1/2.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. O comando declara `#high`; sem troca de modelo.
- **Autorização:** `/apply-bloco fase-6-refino-visual 3`, somente 3.1–3.6. Sem commit, push, PR ou encadeamento de blocos.
- **Progresso:** **18/36 (50%)**; somente os seis checkboxes 3.1–3.6 marcados nesta execução, após as verificações. Snapshot/conferência aprovados.
- **Decisões do kickoff:** mantidas; nenhuma nova decisão de escopo/contrato necessária. Leituras existentes suficientes, confirmado pela inspeção principal e pelo `explorador` somente leitura; não foi utilizada a exceção backend DT-33.

### Implementado e arquivos afetados

- **3.1/3.2:** `app/frontend/src/app/features/acesso/painel-dados.ts` coleta grupos, frota, disponíveis e contratos em aberto pelos serviços existentes, em páginas de 20. Acumula por ID na ordem da API; rejeita página vazia/incompleta/repetida, total alterado ou falta de progresso. Associa placa contratual à frota/grupo, confere coerência de disponibilidade/aluguéis e não fabrica associação ausente. Totais e barras usam os mesmos conjuntos completos; grupos sem veículos não produzem barra.
- **3.3:** mesmo módulo compara dia civil com `Intl.DateTimeFormat` em `America/Sao_Paulo` e atraso por instante estritamente anterior. Referência temporal única por recomposição; contagens independentes, incluindo páginas posteriores, sem usar `AtrasoPendente`, fuso do dispositivo ou offset fixo.
- **3.4:** `painel.component.ts/.html` exibe primeira página de até 20 contratos, na ordem recebida, com placa/condutor/modalidade/retorno/`totalConhecido`, “Exibindo X de Y” e estimativa não final. Reutiliza `MoedaBrlPipe` e `formatarInstanteSp`; sem cálculo de cobrança, filtros, ordenação, paginação ou consulta de detalhe por linha.
- **3.5:** painel recomposto no shell existente com cabeçalho compacto, KPIs, barras, retornos, tabela e estados zero/vazio/carregamento/erro. Falha invalida a leitura agregada, sem totais parciais; retry explícito devolve foco ao título persistente. Respostas após destruição são descartadas e a paginação não continua. A consulta de sessão e seu redirecionamento anterior às leituras foram preservados.
- **Apresentação:** `app/frontend/src/styles/painel-vertice.css`, com escopo `app-painel`, importado em `app/frontend/src/styles.css`; reutiliza tokens e primitivos globais sem alterar o shell. Lucide: LayoutGrid no título, CarFront/FileText/Layers nos KPIs, Clock nos retornos e Undo2/Plus/ArrowRight nas ações. Ícones decorativos, título de 32 × 32 px em `#B8CABD` presente em todos os estados.
- **3.6:** novo `painel.component.spec.ts`, 17 testes dirigidos; adaptação do arquivo existente `app/e2e/tests/acesso.spec.ts`, sem novo teste/arquivo/suíte E2E. Identificação das empresas vem das respostas reais de login, não de `#empresa`; credenciais permanecem somente na memória do teste.
- **Rastreabilidade:** 3.1–3.6, F6-VG-01–04, F6-IN-01/02/05/07/08/10, RF-07/16, RNF-04, DT-02/09/14/24/32, decisão 4 do design e recorte F6-02. Não é aceite integral desses requisitos em todas as superfícies nem conclusão da F6/v1.

### Verificações efetivamente executadas

- `scripts/preflight.sh`, sem `--subir`: passou, um aviso de working tree preexistente. Nenhuma dependência instalada, serviço Docker iniciado ou configuração alterada.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 3 --snapshot`: passou em 12/36, janela exclusiva 3.1–3.6; `.tmp/apply-bloco/fase-6-refino-visual-bloco-3.json`.
- OpenSpec `list`, `status` e `instructions apply --change fase-6-refino-visual --json`: raiz local, schema `prototype-first`, estado `ready`. São verificações de planejamento, não aprovação humana.
- Pelo `verificador`, `scripts/verificar.sh --front --include 'src/app/features/acesso/painel.component.spec.ts'`: **17 testes / 1 arquivo passaram**, exit 0; `.tmp/verificacao/20261129-031355-110692/front-testes.log`. Cobertura: quatro conjuntos paginados, primeira página/ordem/estimativa, totais/barras, zero/vazio/carregamento/falha posterior, retry/foco, associação inconsistente, sessão/destruição, São Paulo/limite estrito/horário de verão e paginação inválida.
- Pelo `verificador`, `scripts/verificar.sh --front-build`: **passou**, exit 0, sem aviso de budget; `.tmp/verificacao/20261129-031356-110698/front-build.log`, bundle inicial 337,06 kB. Nenhuma edição produtiva posterior; não repetido.
- `git diff --check`: passou depois das edições produtivas e da correção final do E2E.
- Context7 Angular/Lucide consultado; versões 22.3.0/1.77.0 não indexadas, retornou documentação atual. Exports das oito classes Lucide conferidos nos tipos instalados. Uma tentativa de importar o pacote diretamente no Node falhou pela ausência do compilador JIT nesse contexto; nenhum problema no build Angular e nenhuma dependência alterada.

### E2E — resultado e limites reais

Somente `scripts/verificar.sh --e2e --grep "registro, login"`, selecionando **“registro, login, logout, recarga e duas empresas nas duas origens”**:

1. `.tmp/verificacao/20261129-031354-110611/e2e.log`: falhou na preparação sintética, HTTP 400 na contratação; `retornoPrevisto` foi enviado em UTC em vez de horário com offset de São Paulo exigido pelo contrato existente. Corrigido apenas o teste para reutilizar os helpers de transporte já existentes.
2. `.tmp/verificacao/20261129-031527-111869/e2e.log`: falhou pelo seletor de região com nome repetido entre seção e wrapper rolável. Restrito o seletor ao wrapper nomeado com `role="region"` e `tabindex="0"`, sem alteração produtiva.
3. **Final `.tmp/verificacao/20261129-031627-112646/e2e.log`: 1 passou**, exit 0, 1m28s. Repetições restritas ao único teste que falhou, após mudanças reais desse teste. Não foram repetidos shell, login unitário ou outras jornadas aprovadas.

Cobertura real: registro/login/credencial inválida/CORS e duas origens; empresa A com grupo/plano/duas viaturas/condutor/contrato sintéticos gravados pela API real, painel com 1 disponível/1 alugado/2 na frota e tabela real; empresa B vazia sem a placa da A. Foco no wrapper da tabela e leitura dos cinco campos; Nova locação, Ver todas as locações, Registrar devolução e Ver devoluções ativados por teclado com rotas/estado corretos, retornando ao painel pelo shell. Preservados nova aba sem sessão, armazenamento sem token, logout por teclado e recarga exigindo login. Não foi executada contratação/devolução pela UI nesta jornada.

Na aplicação real do E2E, assertions em **1440/1100/768/390/320 px**, mais painel vazio de B em 390 px: sem overflow da página, 16/8/16 px do cabeçalho, respiro 40/32 px, ícone 32 × 32 e cor exata. A suíte usa SQL Server real pelo wrapper seguro. Não confundir preparação sintética por API com jornada UI de cadastro/contratação ou certificação integral de isolamento.

### Inspeção de apresentação — evidência separada

- Build de produção servido por HTTP local temporário, Chromium instalado, **cinco estados × 1440/768/390/320 px = 20 inspeções**, altura 900 px. Movimento reduzido em 320 px; normal nas demais. Medições/capturas em **`.tmp/verificacao/inspecao-bloco-3/`**, incluindo `medidas.json`: sem overflow da página ou erro JavaScript observado, ícone verde persistente e respiro 40/32 px. Retry por Enter conservou foco no título.
- **Somente nesta inspeção**, login/sessão e consultas foram interceptados no navegador com fixtures locais para expor estados; não entraram mocks na aplicação. Essas capturas não comprovam API/autenticação, já exercitadas separadamente pelo E2E real.
- Leitura visual das capturas normal 1440/320 e normal/erro 390. Capturas iniciais em 390 px pegaram a saída discreta da sidebar ao cruzar breakpoint; foram recapturadas após confirmar navegação oculta: `normal-390-estavel.png`, `erro-390-estavel.png`, `recaptura-estavel.json`. São as referências finais de 390 px, não os frames de transição.
- Comparação dirigida com `prototypes/visao-geral.html`: hierarquia, três cards, barras, retornos, cabeçalho, estados e tabela preservados. Adaptações produtivas previstas: tokens/CSS global compartilhado, fonte local, componentes Lucide, links reais com alvos de 44 px, datas reais formatadas em São Paulo, primeira página/contagem total, nenhum banner/seletor/rodapé demonstrativo. Mantida a ressalva funcional de estimativa.
- Servidor HTTP temporário encerrado. Nenhuma suíte visual/de protótipo nova. **Não executados:** backend/integração isolados, suíte completa, scanner de segredos (sem commit/PR), Firefox/Safari, leitor de tela ou validação manual pela solicitante. Não há alegação de paridade exaustiva ou aceite humano.

### Fechamento e próxima ação

- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 3 --conferir`: passou em **18/36, bloco 3 concluído**, sem checkbox fora da janela relativo ao snapshot. Não foi iniciado nem adiantado outro bloco.
- **Próximo passo: validação manual pela solicitante** do painel, indicadores, tabela rolável, navegação por teclado e estados responsivos. A aprovação da aplicação/F6 não foi presumida.
- Após validação e autorização explícita, abrir **sessão nova** e executar `/apply-bloco fase-6-refino-visual 4`. Nenhuma continuação de bloco nesta sessão.
- **Estado real:** alterações locais sem commit, push ou PR; sem Sync/Archive, merge ou publicação. PRD/TDD, backend, dependências, ferramentas, HTMLs aprovados e alterações preexistentes preservados.

## Bloco 2 — 29/11/2026 — Apply encerrado

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`, preservada.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente. O comando declara `#high`; não houve troca de modelo.
- **Autorização:** `/apply-bloco fase-6-refino-visual 2`, exclusivamente 2.1–2.6. Sem autorização de commit, push, PR ou encadeamento de blocos.
- **Progresso:** 12/36 (33%). Somente 2.1–2.6 marcadas nesta execução, após as verificações. Bloco 1 e demais alterações preexistentes preservados.
- **Decisões do kickoff:** mantidas, inclusive gate antes do logout, identidade/preferência em memória, data local de São Paulo, queries reais e HTMLs aprovados como fonte visual. Detalhe de veículo continua reservado à tarefa 4.3, sem antecipação de rota.
- **Exceção explicitamente autorizada nesta sessão via `question`:** “Autorizar correção delimitada” em `scripts/verificar.sh`, após falha observada do encaminhamento E2E no npm 11. Alteração de uma linha, `args=(test)` para `args=(test --)`, somente no ramo E2E. Sem ampliar suítes, alterar infraestrutura ou expor conexão. Não é autorização geral para modificar ferramentas.

### Implementado e áreas afetadas

- **2.1:** `shared/shell-cadastral.component.ts/.html` e `src/styles/shell-vertice.css`: sidebar 280/80 px, preferência em memória, marca local, grupos/destinos, controle único, tooltips associados e dispensáveis, drawer mobile com inércia/contenção/restituição e limpeza entre breakpoints. Header 75/56/71 px, data acessível calculada por `Intl.DateTimeFormat` em São Paulo, abreviação em 1100 px, sem consulta de data.
- **Marca:** `app/frontend/public/marca-vertice.svg`, cópia byte a byte da versão (2); ambos SHA-256 `fdfb60a1510d308890767784d97fadb308ea119dd7adf12a724a6539456bdb71`. SVG 168 × 45 px, sem dependência de `docs/` em runtime.
- **2.2:** painel passou a envolver seu conteúdo existente no shell; removidos navegação e logout duplicados. `core/memoria-sessao.ts` guarda username confirmado e preferência, descartados com credenciais; `core/sessao.service.ts` preenche username somente após login confirmado. Conta com iniciais, disclosure e logout real preserva aviso de revogação. Inputs do shell em aluguéis/devolução consultam os gates existentes antes do serviço, sem novo bloqueio por formulário preenchido ou saída enfileirada.
- **2.3:** grupos/planos, pessoas, preços e aluguéis receberam queries reativas com fallback e descarte das subscriptions. Abas sincronizam a query suportada sem perder filtros/formulários; Vínculos remove a query, continua interno e mantém o contexto Clientes conforme o HTML. Marcador transitório de navegação diferencia a remoção interna da query de uma abertura externa padrão. Aluguéis preserva outros filtros aplicados, reinicia página e não desloca foco em recarga automática por query, inclusive no erro.
- **2.4/2.5:** login/registro recompostos com `features/acesso/acesso.css` e editorial compartilhado, títulos Lucide, mostrar/ocultar senha, respiro de 32 px, mensagens/Signal Forms/IDs/limites reais preservados. Não foram adicionados campos, perfil, persistência, endpoints ou dependências.
- **2.6:** ampliados specs existentes do shell/login/sessão, queries e gate da devolução; seletor de foto no spec de veículos restringido ao diálogo para não selecionar a nova logo. Adaptados 12 E2Es existentes à navegação contextual, drawer e conta; nenhum arquivo/suíte E2E novo. Só acesso e shell foram executados.
- **Rastreabilidade:** tarefas 2.1–2.6; F6-IN-01/02/03/04/05/08/09/10, decisão 2/3 do design, DT-02/05/06/14/32, RF-01/02 e RNF-03/04. Não representa conclusão dos demais requisitos ou aceite da F6.

### Verificações efetivamente executadas — frontend

- `scripts/preflight.sh`, sem `--subir`: passou, um aviso de working tree preexistente. Nenhum serviço Docker iniciado ou dependência instalada.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 2 --snapshot`: passou em 6/36, janela 2.1–2.6; `.tmp/apply-bloco/fase-6-refino-visual-bloco-2.json`.
- OpenSpec `list`, `status` e `instructions apply --change fase-6-refino-visual --json`: raiz local, schema `prototype-first`, Apply `ready`. Não constituem aprovação ou teste produtivo.
- Primeira execução pelo `verificador`: `scripts/verificar.sh --front`, com includes explícitos de `shared/shell-cadastral.component.spec.ts`, `features/acesso/login.component.spec.ts`, `core/sessao.service.spec.ts`, `features/frota/veiculos.component.spec.ts`, `features/frota/grupos-planos.component.spec.ts`, `features/pessoas/pessoas.component.spec.ts`, `features/precos/precos.component.spec.ts`, `features/locacoes/alugueis.component.spec.ts`, `features/locacoes/contratacao-locacao.component.spec.ts` e `features/locacoes/devolucao-locacao.component.spec.ts`, todos relativos a `src/app/`: **129 passaram, 7 falharam**, exit 1; `.tmp/verificacao/20261129-024251-94369/front-testes.log`.
- Falhas corrigidas: foco após aplicar hidden/inert; seletor/nome do botão Configurações; expectativa antiga de ausência de Devoluções; seletor genérico de imagem atingindo a logo.
- Após correções, `scripts/verificar.sh --front` com os mesmos includes **exceto sessão e contratação standalone**, que passaram e não mudaram: **118 testes / 8 arquivos passaram**, exit 0; `.tmp/verificacao/20261129-024619-96285/front-testes.log`.
- Após refinamentos reais de contexto/ícones e autenticação, repetidos somente shell/login: `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts' --include 'src/app/features/acesso/login.component.spec.ts'`: **15 testes passaram**, exit 0; `.tmp/verificacao/20261129-025041-98909/front-testes.log`. Contagens das execuções se sobrepõem; não somá-las.
- `scripts/verificar.sh --front-build`: três execuções, todas exit 0, cada uma seguida de mudanças produtivas antes da próxima. Logs `20261129-024251-94372`, `20261129-024619-96289` e **final `20261129-025041-98913`** sob `.tmp/verificacao/`. O primeiro tinha aviso de tamanho do CSS de componente; o shell foi integrado ao CSS global com escopo próprio, conforme a fundação, sem relaxar budgets. Build final sem esse aviso, bundle inicial 331,72 kB.
- `bash -n scripts/verificar.sh`: passou após a correção autorizada. `git diff --check`: passou após as últimas edições produtivas e E2E.

### E2E — resultados, incidentes e seleção real

1. `scripts/verificar.sh --e2e --grep "shell cadastral|registro, login"`: primeira tentativa terminou em **No tests found**, nenhum teste executado, porque o npm consumiu `--grep`; `.tmp/verificacao/20261129-024627-96472/e2e.log`. Correção delimitada aprovada via `question` e aplicada depois disso.
2. Mesmo comando após correção: selecionou dois testes; **“registro, login, logout, recarga e duas empresas nas duas origens” passou**. O executor interrompeu o processo em 120 s antes de resultado final do shell, exit 143; `.tmp/verificacao/20261129-025041-98863/e2e.log`. Não declarar essa invocação inteira aprovada.
3. Primeira tentativa de repetir somente shell encontrou servidor residual da execução interrompida; nenhum teste executado; `.tmp/verificacao/20261129-025304-100524/e2e.log`. Foram identificados e encerrados somente os servidores iniciados por esta sessão, sem alterar configuração de reuso nem encerrar processos de outro trabalho.
4. `scripts/verificar.sh --e2e --grep "shell cadastral"`, limite do executor 600 s: **1 passou**, exit 0, 2m01s; `.tmp/verificacao/20261129-025346-100943/e2e.log`. Acesso aprovado não foi repetido.
5. O teste existente de shell recebeu depois persistência de capturas/medidas e as conferências faltantes de expansão em 768 px, alternância rápida, continuidade de foco e diálogo real. Reexecutado **somente esse teste alterado**, mesmo comando: **1 passou**, exit 0, 2m; **`.tmp/verificacao/20261129-025653-102797/e2e.log`**. Não houve alteração produtiva depois do último build/Vitest.

Cobertura real de acesso: registro, credencial inválida genérica/foco, login, origens, isolamento de duas empresas, sessão somente em memória, logout pelo disclosure, nova aba e recarga exigindo reautenticação. Cobertura real de shell: proteção das rotas, 12 destinos/queries em desktop/mobile, seleção única, menus por teclado, geometrias, modal/inércia/foco, preferências, breakpoints e rascunho preservado em editor de grupo sem salvar cadastro. Não atribuir execução às outras jornadas adaptadas.

### Inspeção de apresentação e limites

- Chromium instalado do projeto, aplicação real: 1440/1280/1279/1101/1100/1024/768/767/390/320 px, altura 844 px; expansão manual em 1024 e **768 × 480**, username sintético longo, alturas baixas e movimento reduzido em 1024/320 × 480. Medições e capturas persistidas em **`.tmp/verificacao/inspecao-bloco-2/`**.
- Conferidos por assertions de navegador: largura final 280/80 ou drawer `min(320px, 100vw - 40px)`; Header 75/56/71; marca 56/84/56, SVG carregado 168 × 45; margem inicial 36/16; avatar 28 e conta 44; padding/gap 24/16 e 12/8; divisória 1 × 24; ordem data/divisória/conta, base expandida 1 px acima da marca e respiro positivo logo/controle; abreviação em 1100 px e ausência de overflow da página. Menus limitados à viewport e rolagem local acessível em tela baixa.
- Inspecionadas visualmente as capturas do shell expandido 1440, trilho 1024, drawer 390 e drawer reduzido 320 × 480. O miolo do painel ainda é o anterior; não representa entrega antecipada do bloco 3.
- Login/registro: seis medições no **build de produção servido localmente**, sem enviar formulário, em 1440/390/320 × 900: respiro 32 px, ícones 32 × 32, sem overflow. Capturas persistidas; leitura visual de login 1440/320 e registro 1440/390. Rótulos produtivos Entrar/Cadastrar/Criar empresa e conta/Já tenho conta conservam contratos acessíveis existentes em vez dos rótulos demonstrativos. Tokens globais, fonte local e componentes Lucide substituem a duplicação inline.
- Conferência adicional de rolagem do build real em 1440 × 320: página rolou 95 px, Header permaneceu em y=0/altura 75; `header-rolagem.json`. **Somente nessa inspeção geométrica**, login/identificação receberam respostas sintéticas pela interceptação de rede do navegador; não é evidência de autenticação/API, já cobertas pelos E2Es reais. Nenhum mock entrou na aplicação.
- Duas tentativas de acessar localhost pela ferramenta de navegador não conectaram; as inspeções produtivas foram realizadas com o Playwright/Chromium instalado localmente. Servidores HTTP estáticos temporários iniciados para inspecionar o build foram encerrados.
- Context7: Angular 22.3.0 e Lucide 1.77.0 não indexados, documentação atual retornada e tipos/exports locais conferidos; npm 11.19.0 não indexado, retornou 11.19.1, confirmando o separador `--`. Sem instalar/atualizar bibliotecas.
- **Não executados:** outras jornadas Playwright, suíte completa, backend, integração isolada, scanner de segredos, Firefox/Safari, leitor de tela ou passagem manual pela solicitante. A inspeção não certifica todos os estados das páginas reservadas aos outros blocos. Redução/fallback de movimento implementados progressivamente; não se alega teste real em navegador sem suporte às transições discretas.

### Fechamento e próxima ação

- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 2 --conferir`: passou após marcar somente as seis tarefas; **12/36, bloco 2 concluído**, sem checkbox fora da janela em relação ao snapshot. O anúncio automático da próxima tarefa não foi usado para iniciar outro bloco.
- **Próximo passo: validação manual pela solicitante**, especialmente navegação, conta/logout, teclado, aparência responsiva e coexistência com seus fluxos. Não é aceite da F6 ou da v1.
- Após validação e autorização explícita, abrir **sessão nova** para `/apply-bloco fase-6-refino-visual 3`. Nenhuma tarefa desse bloco foi implementada nesta sessão.
- **Estado real:** alterações locais sem commit, push ou PR; sem Sync/Archive, merge ou publicação. PRD/TDD, backend, dependências e HTMLs aprovados não foram alterados. Arquivos preexistentes de preparação/bloco 1 e locais `.cursor/`, `.playwright-mcp/` e logo (1) preservados.

## Bloco 1 — 29/11/2026 — Apply encerrado

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch:** `feat/fase-6-refino-visual`, preservada; sem desenvolvimento na `main`.
- **Modelo e variante da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada pelo ambiente, sem troca de modelo.
- **Autorização:** pedido explícito de implementar somente o bloco 1 nesta sessão. Não autoriza continuação, commit, push ou PR.
- **Progresso:** 6/36 tarefas (17%); somente 1.1–1.6 marcadas após o build final. Nenhuma tarefa de outro bloco editada nesta execução.
- **Decisões aprovadas no kickoff:** mantidas as decisões já registradas: HTMLs aprovados como fonte visual, Manrope incorporada com OFL local, Lucide existente, sem biblioteca nova, preservação dos contratos e gates. Nenhuma nova decisão bloqueante identificada; sem nova entrevista ou aprovação presumida.

### Implementado neste bloco

- **1.1:** `app/frontend/src/styles/vertice.css`, importado no CSS global: tokens de identidade, espaçamento, raios, borda/divisória, elevação, foco, durações/easing, tipografia, cards e geometria futura do shell. Adaptação dos utilitários existentes em `app/frontend/src/styles.css` para que a fundação não se limite a variáveis sem uso.
- **1.2:** `app/frontend/public/fonts/Manrope-Variable.ttf`, pesos 200–800, extraído do HTML aprovado sem download/instalação; SHA-256 conferido por assert na extração, igual ao design (`3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6`). Licença distribuída em `app/frontend/public/fonts/OFL.txt`. Escala tipográfica aplicada globalmente e disponível por classes/tokens.
- **1.3:** primitivos CSS de botão, Editar/Excluir opt-in, campo, aviso, vazio, carregamento textual, erro, cabeçalho compacto/respiro, iconografia, abas e família de cards. `campo-texto.component.ts` e `resumo-erro.component.ts` conectados às classes comuns. Nenhum novo componente universal, regra, mock, ação ou dependência.
- **1.4:** tabela e paginação com vocabulário comum; classes reutilizáveis para região rolável e ações; diálogos nativos existentes com cores/elevação e transições progressivas de entrada/saída, laterais pela classe `.left-auto` existente e demais centrais. Sem alteração de handlers, foco, `close()`, Escape ou gates, sem timers/retention de DOM.
- **1.5:** foco imediato floresta/halo lima, tratamento interno de foco de abas/região rolável, estados de seleção/erro/somente leitura/desabilitado e redução global de movimento, abrangendo autenticação/estrutura/sobreposições. Sem substituição dos controles ou painéis nativos.
- **1.6:** nenhum ID, papel ou nome acessível compartilhado mudou. Inputs, labels/for, ajuda+erro em `aria-describedby`, `role="alert"` e `tabindex="-1"` preservados. Nenhum spec precisou mudar; não foi criada suíte visual nem executado `--front` sem includes.
- Guia de integração e exemplos Lucide em `app/frontend/src/app/shared/PRIMITIVOS.md`, distinguindo fundação e integrações posteriores. Tailwind 4.3.5 e `@lucide/angular` 1.77.0 existentes preservados; CSS global/fonte local/componentes Lucide são adaptações produtivas deliberadas em relação ao CSS/fonte/SVG inline dos protótipos, sem copiar JavaScript demonstrativo.

### Verificações efetivamente executadas

- `scripts/preflight.sh`, sem `--subir`: passou; um aviso de working tree preexistente. SQL Server já saudável e configuração de conexão encontrada; nenhum serviço iniciado, migration ou teste autenticado SQL executado.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1 --snapshot`: passou, delimitando 1.1–1.6 em 0/36. Snapshot em `.tmp/apply-bloco/fase-6-refino-visual-bloco-1.json`.
- Consultas de configuração/status/instruções/lista do OpenSpec: raiz local reconhecida, schema `prototype-first`, Apply `ready`. Não equivalem a testes ou aprovação humana.
- `scripts/verificar.sh --front-build`, pelo `verificador`: exit 0, 9 s, log `.tmp/verificacao/20261129-023227-88780`. Após esse build houve uma correção CSS do estado pressionado de `botao-texto`.
- `scripts/verificar.sh --front-build`, pelo mesmo `verificador`, **após a correção e sem novas edições produtivas posteriores**: exit 0, 8 s, log `.tmp/verificacao/20261129-023311-89193`. A repetição ocorreu por mudança real do código; não houve repetição de teste aprovado sem mudança.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1 --conferir`: passou após marcar somente as seis tarefas; 6/36, bloco 1 concluído, sem checkbox alterado fora da janela em relação ao snapshot.
- Não executados: Vitest, Playwright, backend, integração, suíte completa ou scanner de segredos. Não houve commit/PR que exigisse este último.
- Documentação Angular/Lucide consultada via Context7; versões exatas 22.3.0/1.77.0 não indexadas, retorno atual, não documentação exata. Leitura independente do `explorador` confirmou padrões e exports locais relevantes; não constitui teste de runtime.

### Pendências, riscos e limites

- **Próximo passo é validação manual pela solicitante**, especialmente fonte, foco, campos/erros, estados, tabela/paginação e diálogos com movimento normal/reduzido. Não houve inspeção de navegador, comparação visual produtiva, teclado integrado, leitor de tela ou teste multiplataforma nesta sessão. Build não comprova esses resultados nem aceite da F6.
- Cabeçalhos/cards/ações de módulo, região rolável nomeada/focável e integração dos handlers de abas usam a fundação nas tarefas específicas posteriores. O guia/CSS não substitui essa integração: por exemplo, o wrapper atual da tabela da frota ainda precisará receber nome e foco na sua recomposição, sem antecipá-la aqui.
- Tokens/classes de shell/disclosures não implementam sidebar, conta, queries ou nova geometria neste bloco. Não se declara paridade completa de página ou conclusão de F6-IN-08/09/10 em todas as superfícies.
- Alterações preexistentes de preparação em design/spec/tasks/retomada e os arquivos locais `.cursor/`, `.playwright-mcp/` e logo alternativa `(1).svg` foram preservados. `docs/prd.md`, `docs/tdd.md`, HTMLs aprovados, dependências e backend não foram alterados.
- **Estado real:** alterações locais sem commit, push ou PR; sem Sync/Archive, merge ou publicação.
- **Retomada somente em sessão nova**, após validação manual e autorização explícita: `/apply-bloco fase-6-refino-visual 2`. Ler esta seção, executar preflight e snapshot do bloco autorizado. “Pode seguir”, “próximo bloco” ou “já validei” nesta mesma sessão não autorizam continuação. Não houve implementação nem adiantamento do bloco seguinte.

## Preparação antecipada do bloco 2 — 29/11/2026 — sem Apply

- **Change / fase:** `fase-6-refino-visual` / F6 exclusivamente local.
- **Branch / referência observada:** `feat/fase-6-refino-visual`, commit `1285413` de reconciliação DT-33.
- **Modelo da preparação:** `openai/gpt-6.1-sol`; variante efetiva não informada. O comando futuro declara `openai/gpt-6.1-sol#high`; registrar o modelo/variante realmente usado na execução.
- **Autorização:** pedido expresso para preparar também o bloco 2. Não autoriza Apply, início antecipado de tarefas ou encadeamento dos blocos.
- **Progresso real:** 0/36. Bloco 1 ainda pendente, próxima tarefa geral 1.1. Janela futura do bloco 2: somente 2.1–2.6; consultar essa janela não significa iniciá-la.
- **Implementado:** nada em `app/`; nenhuma tarefa marcada. Somente esta documentação de preparação, preservando o kickoff do bloco 1 e a reconciliação feita por outra sessão.

### Escopo e decisões já aprovadas — não reabrir sem conflito concreto

- 2.1: sidebar 280/80 px, breakpoints 1280/768 px, preferência só em memória, logo SVG (2) local, controle desktop na sidebar, drawer mobile modal; Header 75/56/71 px e data local de São Paulo.
- 2.2: shell compartilhado, identidade derivada do username confirmado no login e descartada com as credenciais; conta por disclosure, logout real e aviso existente de revogação não confirmada; coordenação com diálogos/gates existentes.
- 2.3: query reativa e seleção contextual única em componentes reutilizados; Configurações com Seguros/Combustíveis e navegação real, preservando filtros, paginação e guards.
- 2.4/2.5: login/registro conforme HTMLs aprovados, ícones Lucide, mensagens e validações reais, sem novos campos, storage, conta/perfil ou API de identidade/data.
- 2.6: adaptar specs/E2E existentes ao shell real e realizar inspeção responsiva/teclado nos cenários especificados. Não confundir testes de DOM com medição de geometria ou evidência dos protótipos com aplicação.
- DT-33 vigente: HTMLs aprovados são a fonte visual definitiva; não restaurar padrões do Figma/PNG/README. A exceção de leitura mínima não elimina os contratos específicos de conta em memória e data calculada localmente; não criar backend por antecipação neste bloco.

### Decisão resolvida nesta preparação

- Via `question`, a solicitante escolheu **“Preservar bloqueio”**: com gate existente de envio/confirmação/resultado incerto ativo, impedir logout antes de chamar `SessaoService.sair()`, revogar sessão, limpar credenciais/identidade ou iniciar navegação. Informar o motivo de forma acessível, conservar dados/intenção e exigir nova ação explícita após o gate liberar; sem logout enfileirado, bloqueio genérico por formulário preenchido ou confirmação nova de descarte.
- Motivo verificado por leitura principal: `SessaoService.sair()` limpa credenciais no `finally`, e o logout do painel o chama antes da navegação; replicar isso diretamente no shell poderia encerrar a sessão antes de um guard rejeitar a saída. `AlugueisComponent.podeSair()` e os estados `confirmando`/`enviando`/`incerto` já estabelecem os bloqueios a preservar.
- Decisão incorporada ao design, à spec F6-IN-02/09 e às obrigações de 2.2/2.6 em `tasks.md`, sem novo checkbox, mudança de regra/cálculo, contrato remoto ou arquitetura. PRD/TDD/HTMLs e aplicação não foram editados nesta preparação. Não é autorização de Apply.
- “Inclusive detalhe” em 2.2 significa reutilizar o shell quando a rota for criada em 4.3; não antecipar `/veiculos/:id` neste bloco. Query reativa, sobreposições, foco, data e memória da sessão já têm decisões suficientes e não exigem nova entrevista sem conflito concreto.

### Prontidão e verificações efetivamente realizadas

- `git status --short --branch`: branch esperada; retomada modificada pelo kickoff desta conversa e arquivos locais não rastreados já conhecidos, preservados. Nenhuma alteração da aplicação observada nesse status.
- `scripts/preflight.sh`, sem `--subir`: passou, um aviso de working tree. SQL Server saudável, porta 1433 disponível e configuração de conexão encontrada; SDK/dependências/OpenSpec presentes. Não houve teste autenticado de SQL, migration ou início de serviço.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 2`: seis tarefas 2.1–2.6, todas pendentes; próxima geral continua 1.1. Não foi criado snapshot de execução.
- `openspec validate fase-6-refino-visual --strict`: passou após a reconciliação DT-33.
- Leitura de `app/e2e/playwright.config.ts`: suíte usa processos próprios da API/Angular, `reuseExistingServer: false`, catálogo `locadora_e2e` e armazenamento local sintético, sem R2. Portas 4200/5285 sem conexão TCP no instante consultado; conferir novamente na sessão executora e não encerrar processos de outra sessão.
- Cache local contém Chromium e headless shell revisão 1255, correspondente ao `browsers.json` do pacote E2E instalado. Presença de diretório não prova lançamento ou bibliotecas de sistema; nenhum navegador da suíte foi iniciado nesta preparação.
- Context7/Angular consultado sobre queries em componentes reutilizados e rerun de guards: documentação 22.3.0 não indexada, retornou documentação atual. Não assumir recriação de componente ou execução de guard em troca só de query; conferir comportamento com a versão instalada e specs existentes durante o Apply, sem alterar globalmente o roteador por antecipação.
- Relatório somente leitura do `explorador` recebido e analisado; identificou a prioridade logout × gate, conferida no código pelo agente principal e resolvida via `question` acima. Não executou comandos/testes nem alterou arquivos. Não equivale a revisão de implementação ou validação de runtime.
- Nenhuma outra decisão humana bloqueante conhecida após esta preparação; reavaliar contra a entrega real do bloco 1. Nenhum build, Vitest, E2E produtivo, instalação, commit, push ou PR executado nesta preparação.
- Após incorporar a decisão aprovada, `openspec validate fase-6-refino-visual --strict` e `git diff --check` passaram; `scripts/progresso-apply.sh fase-6-refino-visual --bloco 2 --json` confirmou os mesmos 36 checkboxes desmarcados, janela 2.1–2.6 e próxima tarefa geral 1.1. São verificações documentais, não testes da aplicação.

### Plano de verificação do Apply futuro — não executado

- Após as edições, uma invocação de `scripts/verificar.sh --front` com includes explícitos dos specs existentes listados em 2.6: shell, login, sessão afetada, veículos, grupos/planos, pessoas, preços, aluguéis, contratação e devolução.
- Uma invocação de `scripts/verificar.sh --e2e --grep "shell cadastral|registro, login"`, sem jornadas extras ou suíte completa.
- `scripts/verificar.sh --front-build` uma vez após as edições produtivas, conforme obrigação transversal.
- Inspeção real do shell em 1440/1280/1279/1024/768/767/390/320 px e fronteira 1100/1101 px, tela baixa, username longo, movimento normal/reduzido, teclado, interrupções e coexistência com diálogos; registrar apenas cenários realmente exercitados.
- Preservar credenciais fora dos comandos; usar o wrapper oficial. Não instalar browser/dependência nem modificar infraestrutura para contornar falhas sem autorização.

### Condições para iniciar o bloco 2

1. Concluir e verificar o bloco 1 primeiro, com retomada de seus resultados reais. Reavaliar esta preparação contra a fundação efetivamente entregue; não pressupor arquivos/classes futuros.
2. Obter autorização explícita em nova sessão e executar `/apply-bloco fase-6-refino-visual 2`.
3. Na execução, rodar preflight e snapshot do bloco 2, conferir manualmente IDs/diff e preservar alterações concorrentes. Não usar a mensagem genérica do script “bloco 2 em andamento” como autorização para pular tarefas 1.x.
4. Resolver detalhes técnicos dentro do desenho sem perguntas de rotina. Se houver conflito real entre HTML e especificação, mudança de escopo/contrato/segurança, recurso externo não autorizado ou limite do provedor/contexto, parar e registrar estado; nunca presumir resposta enquanto a solicitante estiver ausente.
5. Encerrar com verificações, conferência do snapshot e retomada. Sem bloco 3, commit, push ou PR nesta execução sem autorização aplicável.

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

## Kickoff noturno do bloco 1 — 29/11/2026 — sem Apply

- **Change / fase:** `fase-6-refino-visual` / F6 local.
- **Branch:** `feat/fase-6-refino-visual`; último commit observado `9c0e1a8`.
- **Modelo da sessão:** `openai/gpt-6.1-sol`; variante efetiva não informada. O comando de execução declara `openai/gpt-6.1-sol#high`, a conferir na sessão futura.
- **Progresso:** 0/36; bloco 1 de 6, exclusivamente tarefas 1.1–1.6. Nenhum snapshot de execução criado neste kickoff.
- **Autorização desta preparação:** via `question`, a solicitante escolheu “Preparar bloco 1 (Recomendado)”. Autoriza preparar decisões e prontidão, não iniciar implementação. A aprovação integral da SDD e a resolução da autocontenção já estão registradas abaixo e não precisam ser solicitadas novamente sem mudança dos artefatos.
- **Implementado:** nada. Sem alterações de aplicação, tarefas ou protótipos; sem build, Vitest, Playwright, commit, push ou PR.

### Verificações executadas neste kickoff

- `git status --short --branch`: branch esperada; somente `.cursor/`, `.playwright-mcp/` e logo alternativa `(1).svg` não rastreados, preservados. Nenhuma alteração rastreada preexistente observada.
- `scripts/preflight.sh`, sem `--subir`: passou com um aviso sobre working tree. SQL Server em execução e saudável, porta 1433 disponível, configuração de conexão encontrada, SDK/dependências/OpenSpec presentes. Não comprova login autenticado no SQL nem teste da aplicação; nenhum serviço foi iniciado.
- `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1`: 0/36, seis tarefas 1.1–1.6, próxima 1.1; consulta sem marcar tarefas.
- `openspec validate fase-6-refino-visual --strict`: passou. A validação da CLI não substitui evidência humana nem teste produtivo.

### Limites para a execução futura sem perguntas de rotina

- Seguir o design e os protótipos já aprovados: tokens globais, Manrope incorporada com licença distribuída localmente, Lucide instalado, primitivos reutilizáveis, cabeçalhos 16/8/16 px e respiro 40/32 px com variante de autenticação de 32 px.
- Preservar semântica, nomes, IDs, foco e gates. Não instalar/atualizar dependências, mudar backend/contratos/regras, copiar JavaScript demonstrativo ou antecipar shell, páginas e integrações dos blocos seguintes.
- Tarefa 1.6: executar `scripts/verificar.sh --front` somente com includes explícitos de specs compartilhados cujo contrato coberto tenha mudado. Se nenhum spec precisar mudar, registrar isso, sem executar suíte ampla. Executar `scripts/verificar.sh --front-build` após as edições produtivas. Sem Playwright, backend ou integração neste bloco.
- Problemas técnicos corrigíveis dentro das seis tarefas não exigem nova escolha de produto. Bloqueio real de escopo/contrato/segurança, necessidade de instalação/infraestrutura não autorizada, alteração concorrente incompatível ou limite do provedor/contexto exige parar, preservar trabalho e registrar retomada; ausência da solicitante não autoriza presumir resposta.
- Relatório somente leitura do `explorador` recebido e analisado: não identificou nova decisão humana obrigatória. Não executou comandos ou testes nem alterou arquivos; não constitui validação de runtime ou paridade visual.
- Cuidados técnicos antecipados pelo relatório: utilitários Tailwind atuais podem prevalecer sobre tokens novos; conectar os primitivos à fundação, não apenas declarar variáveis. Campo e resumo de erro são compartilhados, mas tabelas/paginação/drawers vivem nos templates dos módulos: estabelecer estilos reutilizáveis sem recompor antecipadamente essas telas. A fonte está incorporada nos HTMLs com OFL, sem binário separado em `public/`; extrair os bytes já aprovados e distribuir a licença, sem download ou pacote novo. Exports Lucide necessários foram localizados no pacote instalado. O único spec de componente localizado em `shared/` é o do shell; não criar suíte visual ou ampliar testes por inferência.
- Nenhuma nova decisão humana de produto/visual identificada neste kickoff. Isso não garante ausência de imprevistos durante o Apply. A autorização explícita de execução continua pendente.

### Como iniciar depois do kickoff

1. Em sessão de execução explicitamente autorizada, ler esta retomada e conferir se outra sessão alterou o estado desde o kickoff.
2. Executar novamente o preflight obrigatório e `scripts/progresso-apply.sh fase-6-refino-visual --bloco 1 --snapshot`; conferir IDs 1.1–1.6 e diff real, pois o snapshot não protege toda alteração textual.
3. Usar `/apply-bloco fase-6-refino-visual 1` somente após autorização explícita. Ao fechar, conferir o snapshot, registrar resultados reais e encerrar.
4. Não iniciar o bloco 2 nesta sessão. A solicitante deve verificar o fechamento do bloco 1 antes de autorizar o 2 em sessão nova.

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
