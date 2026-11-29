# Preparação autorizada do PR — 29/11/2026

A solicitante informou a validação manual do fechamento documental e,
via `question` nesta sessão, autorizou commits, push e abertura Ready for
review para `main`, após os gates, sem merge. O conteúdo vigente para a
descrição está abaixo; o material anterior foi preservado como histórico.
Título: `feat(interface): aplicar identidade Vértice às jornadas locais`.
Labels existentes selecionadas: `enhancement`, `documentation`, `accessibility`.

## Resumo

Aplicar a identidade Vértice às jornadas locais, conforme os 12 HTMLs
aprovados: CSS compartilhado, Manrope local, iconografia Lucide existente,
shell responsivo com sidebar/trilho/drawer, conta e logout reais,
autenticação, cadastros, contratação e devolução.

O painel usa consultas existentes para indicadores reais, paginação dos
totais e datas em São Paulo. A frota recebe filtros suportados e detalhe
somente leitura em `/veiculos/:id`, com foto privada e ausência válida.
Criar/editar e foto opcional continuam no drawer.

Inclui os 11 commits anteriores de planejamento da F6: marca no PRD,
DT-32/33 e roadmap no TDD (publicação transferida à F7), referências,
protótipos autocontidos, SDD e controle de blocos. Inclui ainda o repasse
correto de `--grep` no wrapper de testes. Não há alteração de backend,
contrato remoto, regra, migration ou dependência.

Fora do escopo: publicação, uso real, conclusão da v1, Sync e Archive.
Arquivos locais `.cursor/`, `.playwright-mcp/` e
`docs/Guia_deploy_LocaCar.pdf` não integram o PR.

## Rastreabilidade

- PRD (`docs/prd.md`): RF-01/02/04–09/11–17, RNF-01–04/07,
  CA-01–05/07/11, no recorte visual das jornadas existentes; não equivale
  a novo aceite integral desses requisitos ou de todas as RN.
- TDD (`docs/tdd.md`): F6 local, F6-01–F6-05;
  DT-01/02/05/06/09/11/14/21/24/27/28/32/33.
  A exceção de nova leitura DT-33 não foi necessária.
- SDD: `openspec/changes/fase-6-refino-visual/{proposal,design,tasks}.md`;
  specs `interface/identidade-navegacao`, `interface/visao-geral` e
  `cadastros/veiculos`; F6-IN-01–10, F6-VG-01–04 e F6-VE-01–03.
  **48/48 tarefas**, blocos 1–8. Passagem manual de teclado e aceite
  exclusivamente local registrados para 6.3/6.5.

## Validação

- [x] Implementação consistente com PRD, TDD e especificações aplicáveis.
- [x] Testes e verificações aplicáveis executados (descrever abaixo).
- [x] Documentação e especificações atualizadas, se necessário.

**Testes executados e resultados:**

- Evidências históricas, conferidas sem reexecutar suítes aprovadas:
  bloco 5, **104 Vitest/6 arquivos**; versão final do acesso/shell,
  **22 Vitest/2 arquivos**, com aviso JSDOM de navegação sem falha;
  E2E final dirigido de acesso/shell, **2/2 aprovados**;
  build final, **348,31 kB**, sem aviso de budget.
- Playwright produtivo do bloco 6:
  `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'` selecionou 28,
  com **16 aprovados/12 falhos**; após correções, repetição restrita
  dos 12 com **9 aprovados/3 falhos**; repetição dos três com **3 aprovados**.
  Os 28 títulos passaram em execuções distintas, não em uma suíte verde
  única. Dois testes históricos de protótipos foram excluídos, não apagados.
- Inspeção produtiva final registrada: 34 combinações em Chromium,
  1440/768/767/390/320 px e movimento normal/reduzido; foco, drawer,
  proporção e favicon em abas claras/escuras. Fixtures de inspeção
  exclusivamente no navegador, separadas do E2E com API/SQL reais.
- Nesta preparação: `openspec validate fase-6-refino-visual --strict`,
  `git diff --check` e `scripts/verificar.sh --segredos` passaram.
  Scanner limitado ao escopo do script, não auditoria universal.
  A checagem adicional contra `main` identificou seis espaços finais no
  texto de licença dos protótipos; removidos sem mudar licença, scripts,
  layout ou recursos incorporados, antes da conferência final do conjunto.
- Evidências completas, comandos, filtros, falhas intermediárias e limites:
  `app/docs/validacao-fase-6-refino-visual.md` e
  `docs/retomada-fase-6-refino-visual.md`. Logs em `.tmp/verificacao/`
  são locais e não acompanham o repositório.
- Sem nova execução de build, Vitest, E2E, backend ou integração nesta
  preparação; produto e testes não foram editados após o fechamento.
  Não há workflow CI versionado; nenhum resultado remoto foi presumido.

## Riscos e pendências

- F6 aceita **somente localmente**. Não é homologação, publicação, uso real
  ou v1 pronta. A F7 e seus gates operacionais/de segurança permanecem futuros.
- Cards do painel em 768 px com sidebar expandida manualmente podem
  sobrepor texto/ícone; observação conhecida no aceite, não corrigida.
- Inspeções limitadas a Chromium e aos estados registrados. Firefox/Safari,
  leitor de tela, cache/perfil habitual e todos os estados/alturas não
  certificados. Não afirmar acessibilidade universal.
- Sem migração/provisionamento/rollout. Eventual rollback deve reverter
  apenas a mudança integrada via PR, preservando dados, contratos e trabalho
  alheio; não executar reset amplo.
- Change permanece ativa, sem Sync/Archive. Revisão do PR ainda necessária;
  Ready for review não é aprovação. **Nenhum merge autorizado.**

---

# Histórico — material local anterior à preparação autorizada

Título proposto: `feat(interface): aplicar identidade Vértice às jornadas locais`

Origem: `feat/fase-6-refino-visual`. Destino: `main`.
Este arquivo prepara conteúdo; não é PR aberto nem autoriza commit/push.
Quando os gates forem atendidos, consultar PRs e labels existentes, revisar
o diff completo e reler `.github/pull_request_template.md` antes da abertura.
Nunca abrir Draft nem apresentar este material como Ready for review.

## Estado vigente — fechamento do bloco 6 / 29/11/2026

Somente os gates 6.3/6.5 foram completados nesta retomada. Via `question`,
a solicitante confirmou **“Sim, teclado validado”** nas jornadas da versão
final e depois **“Conceder aceite local”** contra F6-01–F6-05, com as
limitações informadas. O aceite encerra a F6 no ambiente local, não a v1.
O detalhamento humano, cobertura por títulos/ações e histórico permanecem
em `app/docs/validacao-fase-6-refino-visual.md`.

As referências abaixo a 6.3/6.5 pendentes são históricas e ficam superadas
por este registro, sem reescrever resultados ou tarefas dos outros blocos.
Observação dos cards do painel em 768 px com sidebar expandida manualmente
não corrigida; limites de navegador/cache/leitor de tela preservados.
Aceite não comprova correção nem certificação adicional.

Sem edição produtiva ou de teste, sem novas execuções de E2E, Vitest,
build ou scanner: não repetir verificações aprovadas sem mudança de código.
Preflight e snapshot passaram; conferência final/progresso ficam registrados
na retomada. PRD/TDD não alterados. Material continua sujeito à revisão
integral do diff, template, segredos, PRs existentes, labels, checks e
autorização explícita antes de eventual abertura. Os checklists abaixo
não são marcados como revisão global realizada nesta sessão.

Validação manual deste fechamento documental é o próximo passo. Qualquer
outro bloco somente em sessão nova explicitamente autorizada. Sem commit,
push, PR, merge, Sync, Archive, publicação ou autorização de uso real.

## Resumo

Aplicar a identidade visual Vértice às superfícies existentes, seguindo os
12 HTMLs aprovados da change. Fundação CSS compartilhada, Manrope local,
Lucide existente, shell contextual com sidebar/trilho/drawer e conta/logout
reais, autenticação recomposta e módulos no mesmo vocabulário visual.

Painel com totais/barras/retornos e primeira página de contratos reais,
paginação completa para os indicadores e datas de São Paulo. Frota com
filtros suportados e novo detalhe somente leitura `/veiculos/:id`, foto
privada e ausência válida; cadastro/edição/foto permanecem no drawer.
Abas, filtros, cards, formulários, contratação/edição/devolução preservam
contratos, mensagens, gates e regras existentes. Testes existentes foram
adaptados à navegação/queries e ao contrato acessível; sem suíte E2E nova.

Complemento vigente do bloco 8, **implementado e verificado nas duas sessões**: novos SVGs
fornecidos copiados byte a byte (logo 168 × 45, símbolo nativo 34 × 34
em caixa 32 × 32). Logo também no editorial compartilhado de login/registro,
sem marca textual/assinatura duplicada, ação ou foco; demais textos,
formulários e rodapés preservados. F6-IN-01/04/09, RNF-04, CA-11 e
DT-02/14/32. Fundos e hashes registrados na consolidação; nenhuma mudança
de PRD/TDD, contrato, regra ou dependência.

Histórico do bloco 7: SVGs fornecidos, copiados sem alterar bytes,
logo 168 × 45 na sidebar/drawer, símbolo 32 × 32 no trilho, título global
`Vértice` e favicon SVG local. Marca editorial do acesso e arquivos antigos
preservados. F6-IN-01/09, tarefas 7.1–7.6; hashes e evidências detalhados na
consolidação de validação. Complemento não fecha 6.3/6.5.

Fora do escopo: publicação/F7, uso real, conclusão da v1, novas regras,
cálculos, schema/migrations, dependências, perfil/papel remoto, busca
textual, ordenação nova, detalhe de cliente ou reorganização das jornadas.
A exceção de leitura DT-33 não foi necessária na implementação registrada.

O diff futuro contra `main` inclui também commits anteriores de marca,
PRD/TDD, referências, planejamento/protótipos e ferramentas de blocos;
não são alterações realizadas na sessão do bloco 6. Revisar sua inclusão
explicitamente. O working tree contém trabalho preexistente e arquivos
locais: não adicionar tudo indiscriminadamente nem descartar esses arquivos.

## Rastreabilidade

- PRD (`docs/prd.md`): RF-01/02/04–09/11–17; RNF-01–04/07;
  CA-01–05/07/11 no recorte da apresentação e jornadas existentes.
  Esses vínculos não significam aceite integral de cada requisito.
- TDD (`docs/tdd.md`): F6 local, DT-01/02/05/06/09/11/14/21/24/27/28/32/33.
  Sem alteração de PRD/TDD nesta sessão de consolidação.
- SDD: `openspec/changes/fase-6-refino-visual/{proposal,design,tasks}.md`,
  specs `interface/identidade-navegacao`, `interface/visao-geral` e
  `cadastros/veiculos`. F6-IN-01–10, F6-VG-01–04 e F6-VE-01–03.
  Tarefas 1.1–5.6 registradas nos blocos anteriores; estado real de
  6.1/6.2/6.4/6.6 concluídas neste bloco; 6.3/6.5 pendentes do gate humano.
   Plano ampliado por aprovação explícita para 48 tarefas/bloco 8.
   8.1–8.3 implementadas na primeira sessão; retomada completou os dois E2Es
   de 8.4, build/inspeção produtiva de 8.5 e consolidação de 8.6.
   Nenhuma tarefa humana de outro bloco alterada.
   Não afirmar conclusão integral enquanto 6.3/6.5 estiverem abertas.

## Validação

- [ ] Implementação consistente com PRD, TDD e especificações aplicáveis.
- [ ] Testes e verificações aplicáveis executados (descrever abaixo).
- [ ] Documentação e especificações atualizadas, se necessário.

**Testes executados e resultados:**

- Retomada do bloco 8, pelo verificador, uma vez cada:
  `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`
  → **exit 0, dois selecionados/aprovados, zero falhos/pulados, 4m58s**;
  `.tmp/verificacao/20261129-162610-163940/e2e.log`.
  Títulos/cobertura efetiva detalhados na consolidação; API e SQL Server reais.
  `scripts/verificar.sh --front-build` → **exit 0, 16 s, inicial 348,31 kB**,
  sem aviso de budget;
  `.tmp/verificacao/20261129-163111-166687/front-build.log`.
  Sem repetir os 22 Vitest já verdes ou alterar produto/spec nesta retomada.
- Inspeção 8.5 do build: **34 combinações** de login/registro e marca do shell,
  1440/768/767/390/320, expansão manual em 768 e drawer mobile, movimentos
  normal/reduzido, sem overflow da página ou exceção JS. Foco/teclado,
  proporção, ocultação do editorial em 767 e ausência de sobreposição
  marca/controle conferidos. Recursos distribuídos com hashes preservados.
  Fixtures exclusivamente no navegador, não no produto nem prova da API.
  `.tmp/verificacao/inspecao-bloco-8-retomada/medidas.json` e capturas.
  Favicon em prancha 16/32 sobre claro/escuro; pintura efetiva junto a
  “Vértice” observada nas faixas de abas claras/escuras em perfis Chromium
  temporários. Só observação de aba refeita após corrigir tema GTK/idioma
  do instrumento; sem repetir os testes/build/34 combinações.
  Perfis, navegadores, servidor e instrumento próprios removidos/encerrados.
  Cache/perfil habitual, Firefox/Safari e leitor de tela não certificados.
- Fechamento desta retomada: `scripts/verificar.sh --segredos` → **exit 0**,
  nenhuma ocorrência no escopo do script;
  `.tmp/verificacao/20261129-163549-170308`. Não é auditoria universal
  de ignorados/não rastreados/histórico. Conferência final do diff/snapshot
  e progresso registrados na retomada de encerramento; 6.3/6.5 preservadas.
- Histórico da primeira sessão do bloco 8, pelo verificador, uma vez cada:
  `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts' --include 'src/app/features/acesso/login.component.spec.ts'`
  → **exit 0, 22 testes/2 arquivos, 34 s**, aviso JSDOM sem falha;
  `.tmp/verificacao/20261129-160051-147900/front-testes.log`.
  `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`
  → **exit 1, 1 s**, URL `http://127.0.0.1:5285/health` já em uso;
  `.tmp/verificacao/20261129-160128-148433/e2e.log`.
  Nenhum teste E2E executado, sem seleção/títulos individuais informados.
  Sem repetição, alteração de reuso ou encerramento de processo alheio.
   Naquela sessão, build e inspeção produtiva de 8.5 não executados; bytes novos sem
  evidência de pintura de favicon/abas claras/escuras. Resultados históricos
  abaixo não validam essa substituição. Retomada do próprio bloco 8
  somente em sessão nova com autorização explícita.
- Scanner do bloco 8: `scripts/verificar.sh --segredos`, **exit 0**,
  `.tmp/verificacao/20261129-160328-149403`; nenhuma ocorrência no escopo
  do script, sem alegar auditoria universal de ignorados/histórico.
- Resultados históricos dirigidos, falhas/repetições e seus limites estão
  em `docs/retomada-fase-6-refino-visual.md`, blocos 1–5.
  Bloco 5: 104 testes/6 arquivos aprovados, log
  `.tmp/verificacao/20261129-100954-141558/front-testes.log`.
- Consolidação de paridade/ícones/shell e lacunas:
  `app/docs/validacao-fase-6-refino-visual.md`.
- Bloco 6: `scripts/preflight.sh` passou com aviso de working tree;
  snapshot do bloco 6 passou. Única execução de
  `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'` selecionou 28:
  16 passaram/12 falharam, exit 1, 26m28s,
  `.tmp/verificacao/20261129-121846-21721/e2e.log`.
  Correções apenas em oito arquivos E2E existentes; repetição dos 12
  falhos: nove passaram/três falharam, exit 1, 8m21s,
  `.tmp/verificacao/20261129-124744-38423/e2e.log`.
  Repetição dos três remanescentes após correções: três passaram,
  exit 0, 2m12s, `.tmp/verificacao/20261129-125851-45933/e2e.log`.
  Os 28 títulos tiveram passagem em execuções distintas; nunca apresentar
  a primeira suíte como verde ou somar repetições como cenários novos.
  Títulos, comandos/filtros efetivos, ações e limites na consolidação.
- `scripts/verificar.sh --segredos`: exit 0,
  `.tmp/verificacao/20261129-122003-22756` e, após correções reais dos
  testes, `.tmp/verificacao/20261129-125857-46102`. Escopo limitado ao scanner,
  não auditoria universal de arquivos não rastreados ou do histórico.
- No bloco 6, nenhum Vitest repetido ou spec de componente/código produtivo
  editado. Sem backend/integração/suíte visual/build extra naquele bloco.
- Bloco 7: `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts'`:
  exit 0, 17 testes/1 arquivo, 28 s,
  `.tmp/verificacao/20261129-140452-80308/front-testes.log`.
  `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas'`:
  exit 0, um selecionado/aprovado, 2m32s,
  `.tmp/verificacao/20261129-140522-80620/e2e.log`.
  Ambos uma vez pelo verificador; sem repetição e sem editar produto/spec
  após as execuções. Scanner `scripts/verificar.sh --segredos`: exit 0,
  `.tmp/verificacao/20261129-140859-83540`, com limites de escopo do script.
  `git diff --check` passou; conferência do snapshot do bloco 7 aprovada,
  apenas 7.1–7.6 marcadas, 40/42 tarefas (95%). 6.3/6.5 seguem abertas.

## Riscos e pendências

- Bloqueio da URL resolvido antes da retomada: sem resposta HTTP na consulta
  inicial; E2E executou com servidores próprios, sem encerrar processo alheio
  ou alterar reuso. Validar manualmente logo, teclado e favicon no navegador habitual;
  sem presumir aceite ou conclusão F6/v1.
- Resultados/títulos/cobertura e correções já registrados na consolidação.
  Testes históricos de protótipos foram excluídos por título, não removidos.
- Passagem manual de teclado pela solicitante e aceite local explícito
  F6-01–F6-05 pendentes. Não declarar F6/v1 concluída ou PR apto à abertura.
- Lacuna histórica de build posterior ao bloco 5 resolvida no bloco 7:
  `scripts/verificar.sh --front-build`, exit 0, 12 s, inicial 348,29 kB,
  `.tmp/verificacao/20261129-140449-80226/front-build.log`. Sem edição
    produtiva posterior até o bloco 7. O bloco 8 alterou o produto e recebeu
    novo build/inspeção na retomada acima. Isso não substitui o gate manual.
- Inspeção histórica complementar do bloco 7: oito combinações de marca em
  1440/768/390/320, expansão manual/foco e movimento reduzido, sem overflow
  da página ou sobreposição marca/controle. Fixtures só no navegador,
  separadas do E2E real. Caixa dos SVGs difere do conteúdo visível, sem crop.
  Título/favicon local carregados no acesso; pintura do ícone e título
  confirmados visualmente na janela Chromium isolada (`aba-isolada.png`),
  após tentativas obstruídas/não localizadas; captura geral descartada.
  Perfil novo não certifica cache habitual/Firefox/Safari.
  Conferir manualmente. Cards do painel apertados em 768
  expandida manualmente são observação fora do escopo, não corrigida.
- Inspeções produtivas anteriores somente em Chromium, parte delas com
  fixtures exclusivamente no navegador. Sem certificação exaustiva de
  estados, Firefox/Safari, leitor de tela ou fallback real em navegador
  sem transições discretas. Não confundir com provas dos protótipos.
- Sem migração, rollout ou provisionamento nesta entrega local.
  Eventual rollback futuro deve ser delimitado ao PR integrado,
  preservando dados/contratos e trabalho alheio; não executar reset amplo.
- Consultar autenticação da plataforma, PRs, checks, regras e labels
  antes de futura abertura autorizada; nenhuma consulta remota de labels,
  revisão, aprovação ou resultado CI foi feita nesta preparação.
- Sem commit, push, abertura de PR, merge, Sync, Archive ou publicação.
