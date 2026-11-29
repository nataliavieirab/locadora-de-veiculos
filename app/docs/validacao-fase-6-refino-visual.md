# Consolidação local — F6 / blocos 6–8

Change: `openspec/changes/fase-6-refino-visual`. Esta consolidação distingue
evidências automatizadas de aceite humano; não é publicação, revisão
independente de segurança ou conclusão da v1.
Evidências anteriores são históricas; sua leitura não significa nova execução.

## Registro vigente — fechamento dos gates do bloco 6 / 29/11/2026

Retomada autorizada exclusivamente para o bloco 6. Snapshot inicial aprovado:
**46/48**, tarefas 6.1/6.2/6.4/6.6 já concluídas, somente 6.3/6.5 abertas.
As referências a gates humanos pendentes nas seções abaixo descrevem o
estado de suas respectivas sessões; este registro as supera, sem apagar
histórico ou modificar implementação/checkbox de outro bloco.

### 6.3 — cobertura e passagem manual de teclado

A cobertura efetiva continua discriminada em “Execução produtiva histórica —
bloco 6”: os 28 títulos selecionados, ações atingidas na primeira execução,
lacunas dos casos falhos e ações completadas nas repetições restritas.
Leitura dos três logs nesta retomada confirmou **16 aprovados/12 falhos**,
depois **nove aprovados/três falhos** e finalmente **três aprovados**.
Não se apresenta a primeira execução como verde nem se atribuem ações
posteriores aos casos que falharam antes de alcançá-las.

A solicitante informou a validação manual dos blocos 7, 8 e demais blocos
no pedido inicial. Pela ferramenta `question`, confirmou especificamente
**“Sim, teclado validado”** para a versão final da aplicação: acesso,
cadastros, painel, detalhe de veículo, contratação e devolução, com foco
visível, abertura/fechamento e restituição de foco dos diálogos, sem
impedimentos. É declaração humana, não execução ou observação nova do agente.
Com cobertura já documentada e passagem manual obtida, **6.3 atendida**.

### 6.5 — aceite local explícito

Após a confirmação de teclado, a solicitante escolheu via `question`
**“Conceder aceite local”**, conhecendo as evidências e limitações:

- **F6-01:** identidade Vértice e sidebar nas rotas autenticadas.
- **F6-02:** autenticação e painel fiéis, com mensagens e números reais.
- **F6-03:** detalhe com foto, ausência válida e edição no drawer.
- **F6-04:** demais telas no sistema visual comum, filtros suportados e
  regras preservadas.
- **F6-05:** jornadas por teclado e testes afetados aprovados.

**6.5 atendida; aceite da F6 exclusivamente local obtido.** A observação de
texto/ícone dos cards do painel em 768 px com sidebar expandida manualmente
permanece registrada e não corrigida; a concessão não é evidência de
correção. Permanecem os limites de Chromium, Firefox/Safari, leitor de tela,
cache habitual e estados não observados. Não se alteram critérios,
PRD/TDD ou regras, nem se declara certificação adicional.

### Verificações e limites desta retomada

- `scripts/preflight.sh`: passou, com aviso de working tree preexistente.
- Snapshot do bloco 6: passou, janela exclusiva 6.1–6.6.
- OpenSpec reconheceu raiz local, schema `prototype-first`, planejamento
  completo e Apply `ready`, com duas tarefas humanas pendentes. Isso não
  constituía aceite; as confirmações acima são sua evidência.
- Leitura dos logs históricos do bloco 6 e do E2E/build final do bloco 8:
  resultados compatíveis com os registros existentes, sem reexecução.
  Últimos logs: `20261129-162610-163940/e2e.log` (dois aprovados) e
  `20261129-163111-166687/front-build.log` (build concluído, 348,31 kB),
  ambos sob `.tmp/verificacao/`.
- Nenhum código, spec, dependência ou configuração alterado nesta retomada.
  Sem repetir E2E, Vitest, build ou scanner já aprovados; 6.4 não foi
  reaberta. Scanner histórico mais recente:
  `.tmp/verificacao/20261129-163549-170308`, exit 0 no escopo do script,
  sem alegar nova execução ou auditoria universal.
- Explorador acionado para leitura ampla, mas encerrou por limite de uso
  sem relatório. Não se atribui verificação independente a essa tentativa
  nem houve fallback/troca de modelo. Conferência documental pelo principal.

Rastreabilidade: tarefas **6.3/6.5**, F6-01–F6-05, vínculos de requisitos e
decisões já discriminados no inventário e no material local do PR.
Conferência final do snapshot/progresso registrada na retomada da sessão.
Sem commit, push, PR, merge, Sync, Archive ou publicação; v1 não concluída.
O passo seguinte é a validação manual deste fechamento documental pela
solicitante, não repetição das jornadas já confirmadas. Qualquer próximo
bloco exige sessão nova e autorização explícita; nenhum bloco novo é criado.

## Complemento vigente — retomada do bloco 8 / F6-IN-01/04/09

29/11/2026, sessão nova explicitamente autorizada, somente 8.1–8.6.
As implementações 8.1–8.3 e os quatro specs ajustados na primeira sessão
foram preservados, sem nova edição produtiva ou de testes. Esta retomada
completa as evidências pendentes de 8.4–8.5 e a consolidação de 8.6.
Não constitui aceite da aplicação ou conclusão da F6/v1; 6.3/6.5 continuam abertas.

### 8.4 — execução dirigida efetiva

Preflight/snapshot aprovados. A URL 5285 estava sem resposta antes do E2E
(`curl` exit 7/HTTP 000); nenhum processo alheio encerrado nem reuso alterado.
O verificador executou uma vez
`scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`:
**exit 0, dois selecionados/dois aprovados, zero falhos/pulados, 4m58s do wrapper**.
Log `.tmp/verificacao/20261129-162610-163940/e2e.log`, conferido pelo principal:

- `registro, login, logout, recarga e duas empresas nas duas origens`:
  registro/login reais em desktop/mobile, marca compartilhada e metadados
  no acesso, erro genérico e foco, painel com dados reais/tabela/links por
  teclado, isolamento A/B, credenciais só em memória, logout e recargas.
- `shell cadastral protege rotas, navega em desktop/mobile e exige reautenticação após recarga`:
  rotas protegidas, destinos/queries/contexto, imagens e metadados,
  caixas 168 × 45/32 × 32 e símbolo nativo 34 × 34, alternativa única,
  ausência de ação/tabulação e assinatura textual duplicada; alternância,
  drawer/foco, conta/Configurações, tela baixa, movimento reduzido e
  convivência com editor sem perder rascunho.

Os **22 Vitest/2 arquivos** já aprovados na primeira sessão não foram
repetidos: nenhum código coberto mudou. Log histórico efetivamente lido
nesta retomada: `.tmp/verificacao/20261129-160051-147900/front-testes.log`.
Nenhuma nova suíte/arquivo E2E, outra jornada, backend ou integração.

### 8.5 — build e inspeção produtiva

Pelo verificador, após o E2E, uma vez `scripts/verificar.sh --front-build`:
**exit 0, 16 s, inicial 348,31 kB, sem aviso de budget**.
Log `.tmp/verificacao/20261129-163111-166687/front-build.log`, conferido pelo
principal. Não houve edição produtiva posterior.

Build servido por HTTP temporário próprio, Chromium **159.0.8154.6**:
**34 combinações**, altura 900 px, movimento normal/reduzido:
login/registro em 1440/768/767/390/320; shell expandido/trilho em 1440,
trilho/expansão manual em 768 e drawer em 767/390/320.
Login/sessão/consultas vazias interceptados **somente no navegador**:
esta inspeção de apresentação não comprova API/autenticação, separadamente
exercitadas pelo E2E acima. Sem fixtures ou instrumentos no produto.

- Imagens decodificadas, alternativas e proporção preservadas.
  Shell 168 × 45; trilho 32 × 32 com natural 34 × 34, bloco 84 px,
  controle no topo 40 px/intervalo 8 px; expandida/drawer com bloco 56 px.
  Sem sobreposição entre marca e controle.
- Acesso aproximadamente 240 × 64,281 px em 1440/768, esquerda 9,333%,
  topo 5%, limite 14cqh/encaixe contido e sem sobreposição com acento/título.
  Painel e logo ocultos juntos em 767/390/320; sem imagem no formulário
  ou assinatura separada no bloco da marca. Rodapés distintos preservados.
- Tab real no acesso sem foco na imagem, foco visível no campo;
  Espaço alterna sidebar preservando foco. Enter abre drawer, Shift+Tab/Tab
  contidos, Escape restitui foco e limpa inércia/bloqueio de rolagem.
  Movimento reduzido sem transição da sidebar.
  Sem overflow horizontal da página ou exceção JavaScript nas 34 combinações.
- HTTP 200 dos SVGs distribuídos; favicon `image/svg+xml`, natural 34 × 34.
  Hashes do build iguais aos hashes de origem/destino registrados abaixo:
  logo `1a1be355ae6448d9cabc8bd693b80081806853e665827bb4b6fbcb76d15c53b3`,
  favicon `f2e80d282aa9622e0be076564d73e45ed76abdcfdf767cbc0d4763fe060eb26c`.
  Fundos incorporados preservados; nenhuma transformação/recoloração.

Evidências: `.tmp/verificacao/inspecao-bloco-8-retomada/medidas.json`
(34 combinações/30 registros de teclado) e capturas.
Leitura visual efetiva: login 1440/767, registro 768/320 reduzido,
shell 768 trilho/expandida e drawer 320 reduzido.
Mesmas marcas e geometria dos protótipos aprovados; divergências intencionais
continuam arquivos locais/CSS compartilhado/título global, sem data URI,
banner ou scripts demonstrativos no produto.

**Favicon pequeno e aba são evidências diferentes:** prancha temporária
`favicon-16-32-fundos.png` mostra o recurso real em 16/32 sobre claro/escuro;
não representa a aba. Dois perfis Chromium novos com interface, esquemas
**Claro/Escuro selecionados nas configurações somente desses perfis**:
símbolo pintado junto a “Vértice” observado nas faixas
`aba-{clara,escura}-faixa.png`. Capturas X11 exclusivamente das janelas
próprias; somente a faixa da interface é usada como prova de aba.
O tema GTK inicialmente produziu duas abas escuras, não aceitas como par
claro/escuro; a inspeção do idioma de Configurações teve uma tentativa
sem sucesso. Corrigido apenas o instrumento/perfis temporários e refeita
somente a observação das abas, sem repetir E2E, build ou as 34 combinações.

Servidores, navegadores e perfis próprios encerrados/removidos; instrumento
temporário `app/inspecao-bloco8.cjs` removido. Context7 Playwright consultado:
1.65.1 não indexada; documentação atual servida e execução local compatível.
Não certifica cache/perfil habitual, Firefox/Safari, leitor de tela, todas
as condições de altura/estados ou fallback em outros navegadores.
Observação preexistente preservada: cards do painel ficam apertados/com
sobreposição texto/ícone em 768 expandida manualmente, fora do recorte de
marca deste complemento; nenhum módulo alterado para corrigi-los.
**Passo seguinte: validação manual pela solicitante**, sem aceite presumido.

### 8.6 — consolidação e limites de entrega

Evidências/inventário e material local do PR atualizados, preservando
abaixo o histórico e os hashes de 8.1–8.3. Rastreabilidade do complemento:
F6-IN-01/04/09, preservação de F6-IN-05/10, RNF-04, CA-11 e DT-02/14/32.
Sem mudança de PRD/TDD, regra, contrato, configuração ou dependência.

`scripts/verificar.sh --segredos`: **exit 0**, nenhuma ocorrência no
escopo do script; `.tmp/verificacao/20261129-163549-170308`.
Não é auditoria universal de ignorados/não rastreados/histórico.
Conferência final do diff/snapshot e progresso registrados na retomada
de encerramento desta sessão. Nenhuma marcação de 6.3/6.5, aceite humano,
commit, push, PR, merge, Sync, Archive ou publicação.

## Histórico — primeira sessão do bloco 8 parcial / F6-IN-01/04/09

29/11/2026, somente tarefas 8.1–8.6 autorizadas. Interrupção durante 8.4
por indisponibilidade da URL do E2E. Não há aceite visual, build final ou
inspeção produtiva dos novos recursos. Evidências do bloco 7 abaixo são
históricas e não validam os bytes novos nem a marca agora aplicada no acesso.

### Implementado e conferido

- **8.1:** parser `xml.etree.ElementTree`, dimensões/viewBox e inspeção
  estrutural confirmaram logo 168 × 45 e símbolo 34 × 34, sem scripts,
  eventos, raster, referências externas, DOCTYPE/entidades, foreignObject
  ou animações nos arquivos recebidos. Elementos encontrados: svg, g,
  path, rect, defs, mask e clipPath. Cópias byte a byte, sem reconstruir
  metadata ausente, recolorir, cortar ou restaurar fonte excluída.
  SHA-256 da origem em `docs/referencias-visuais/figma-vertice/` **igual**
  ao destino em `app/frontend/public/`:
  - `logo-vertice.svg`: `1a1be355ae6448d9cabc8bd693b80081806853e665827bb4b6fbcb76d15c53b3`.
  - `favicon-vertice.svg`: `f2e80d282aa9622e0be076564d73e45ed76abdcfdf767cbc0d4763fe060eb26c`.
  Fundos incorporados `#173C35`/`#134038` preservados.
- **8.2:** mesmos recursos/caminhos no shell compartilhado; logo na caixa
  168 × 45 com `object-fit: contain`, símbolo nativo 34 × 34 contido em
  32 × 32 pelo CSS existente. Nenhum handler, geometria, controle ou
  transição alterado. Alternativas acessíveis preservadas, sem assinatura
  textual adicional, ação ou foco. Título `Vértice`, favicon local e
  MIME `image/svg+xml` existentes conferidos e mantidos.
- **8.3:** `EditorialAcessoComponent` usa uma única imagem local com
  alternativa “Vértice — Gestão de locadoras” em vez de marca textual e
  `.marca-sub`. CSS somente do bloco da marca: esquerda 9,333%, topo 5%,
  largura `min(240px, 72cqw)`, altura automática, máximo 14cqh,
  `object-fit: contain`, alinhamento esquerdo/superior.
  Login/registro continuam compondo o mesmo editorial, oculto abaixo de
  768 px; acento, textos/ciclo, rodapé editorial e institucional separados
  preservados. Nenhuma marca adicionada ao formulário.
- **8.4 parcial:** somente specs existentes de shell/login e E2Es de
  shell/acesso ajustados; assertions funcionais preservadas. Vitest cobre
  composição compartilhada em login/registro, alternativa, assinatura
  única e ausência de ação/tabulação. E2E atualizado para dimensão nativa
  34 × 34 e marca de acesso, **sem execução de teste individual** nesta
  sessão devido ao bloqueio abaixo. Não marcar 8.4 como concluída.

### Verificações reais e bloqueio

Pelo subagente `verificador`, uma invocação de cada, logs conferidos pelo
agente principal:

1. `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts' --include 'src/app/features/acesso/login.component.spec.ts'`:
   **exit 0, 22 testes/2 arquivos, 34 s do wrapper**; Vitest 26,94 s.
   `.tmp/verificacao/20261129-160051-147900/front-testes.log`.
   Aviso JSDOM “Not implemented: navigation to another Document”, sem falha.
2. `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas|registro, login'`:
   **exit 1, 1 s, bloqueado na inicialização** porque
   `http://127.0.0.1:5285/health` já está em uso.
   `.tmp/verificacao/20261129-160128-148433/e2e.log`.
   O log confirma o filtro recebido, mas **não informa seleção/quantidade
   ou títulos individuais executados**; nenhum cenário aprovado, falho ou
   pulado. Não atribuir cobertura produtiva às assertions adicionadas.
3. `scripts/verificar.sh --segredos`: **exit 0**, nenhuma ocorrência no
   escopo do scanner; `.tmp/verificacao/20261129-160328-149403`.
   Não é auditoria universal de ignorados/não rastreados/histórico.

Não houve repetição, encerramento de processo alheio, mudança de
`reuseExistingServer`, ferramenta/dependência nova ou investigação por
tentativa e erro. **8.5 não iniciada:** não executados `--front-build`,
inspeção responsiva produtiva, capturas, medição 16/32 ou observação de
favicon em abas claras/escuras. Instrumento temporário de inspeção
preparado, mas não executado, foi removido. Não há evidência nova de
carregamento HTTP/decodificação/pintura da aba dos novos SVGs.
JSDOM não comprova visibilidade CSS, proporção renderizada ou teclado real.

Context7 Angular consultado: 22.3.0 não indexada; documentação atual
confirma cópia de `public/` sem transformação. Compatibilidade de templates
confirmada pelos testes dirigidos; isso não substitui build produtivo.

### Pendências

Resolver com o responsável o uso preexistente da URL do E2E. Retomar
**o próprio bloco 8**, em sessão nova explicitamente autorizada, sem
repetir os 22 testes já aprovados caso o código correspondente não mude.
Faltam E2E efetivamente executado (8.4), build/inspeção (8.5) e fechamento
completo das evidências (8.6). 6.3/6.5 permanecem abertas; validação manual
pela solicitante é o próximo passo de aceite, não realizada nesta sessão.
Sem commit, push, PR, merge, Sync, Archive ou publicação.

## Histórico — bloco 7 / F6-IN-01/09

Implementação delimitada das tarefas 7.1–7.5, em 29/11/2026. Substitui
somente a marca histórica do shell e os metadados globais. Marca editorial
do login/registro, módulos, regras, contratos e recursos antigos preservados.

- **7.1:** XML lido por `xml.etree.ElementTree`; dimensões/viewBox 168 × 45
  e 32 × 32 confirmadas. Inspeção estrutural e buscas do explorador sem
  scripts, eventos, referências externas, entidades/DOCTYPE, raster,
  foreignObject ou animações. Namespace XML/xlink e metadata de procedência
  não são dependências externas. Cópias byte a byte em `frontend/public/`.
  SHA-256 de origem **e** destino:
  - `logo-vertice.svg`: `eb8a8ddefcab1d06b90b0fc14c049d1da1447afb679a0d143415641553d37824`.
  - `favicon-vertice.svg`: `f29b3e6aa8641a79765ce11c54e4a06d308347877289162386e490eb5868575c`.
- **7.2:** shell usa `/logo-vertice.svg` na expandida/mobile e imagem
  `/favicon-vertice.svg` no trilho, sem “vé”, ação ou foco novo. Alternativa
  única visível/acessível “Vértice — Gestão de locadoras”. Caixas 168 × 45
  e 32 × 32, transparência/proporção preservadas, sem assinatura duplicada.
  CSS da marca curta limitado a tamanho/encaixe; sem alterar geometrias,
  handlers, breakpoints ou transições do shell.
- **7.3:** `src/index.html` define `Vértice` e favicon local SVG com MIME
  `image/svg+xml`. Buscas em rotas/serviços/configuração não localizaram
  sobrescrita de título. Assets existentes `public/**/*`, sem configuração,
  manifest, fallback ou dependência nova. `favicon.ico` e `marca-vertice.svg`
  continuam presentes. Context7 Angular consultado: versão 22.3.0 não
  indexada; documentação atual confirma cópia as-is de public; build local
  confirma compatibilidade com a versão instalada.
- **7.4:** somente specs existentes do shell ajustados; casos funcionais
  preservados. Incluem atributos/nome/dimensões, ausência do texto antigo,
  uma imagem acessível por modo, decodificação, título e favicon no acesso
  e nas rotas autenticadas. Pelo verificador, uma execução de cada:
  - `scripts/verificar.sh --front --include 'src/app/shared/shell-cadastral.component.spec.ts'`:
    **exit 0, 17 testes/1 arquivo, 28 s**;
    `.tmp/verificacao/20261129-140452-80308/front-testes.log`.
    JSDOM emitiu “Not implemented: navigation to another Document”, sem falha.
  - `scripts/verificar.sh --e2e --grep 'shell cadastral protege rotas'`:
    **exit 0, um selecionado/aprovado, 2m32s**;
    `.tmp/verificacao/20261129-140522-80620/e2e.log`.
    API/SQL Server reais pelo wrapper seguro, sem suíte backend separada.
  Sem repetição de teste aprovado ou caso falho; nenhuma alteração posterior
  nos specs/produto. Logs conferidos pelo agente principal.
- **7.5 — build:** `scripts/verificar.sh --front-build`, uma execução,
  **exit 0**, 12 s, sem aviso de budget, inicial 348,29 kB. Log:
  `.tmp/verificacao/20261129-140449-80226/front-build.log`.
  Nenhuma alteração produtiva posterior; resolve a lacuna histórica de
  build posterior ao bloco 5, sem repetir suas suítes.
- **7.6:** inventário/validação e material local do PR atualizados, sem
  alterar PRD/TDD. `scripts/verificar.sh --segredos`: **exit 0**, nenhuma
  ocorrência no escopo do scanner; `.tmp/verificacao/20261129-140859-83540`.
  Não é auditoria universal de não rastreados/ignorados/histórico.
  `git diff --check`: passou, sem saída. Após marcar apenas 7.1–7.6,
  `scripts/progresso-apply.sh fase-6-refino-visual --bloco 7 --conferir`:
  conferência aprovada, **40/42 (95%)**, nenhum checkbox fora da janela.
  A mensagem “último bloco em andamento” reflete 6.3/6.5 ainda pendentes,
  não falha automatizada. Retomada atualizada; sem commit/push/PR/Sync/Archive.

### Inspeção dirigida da aplicação compilada

Evidências em `.tmp/verificacao/inspecao-bloco-7/medidas.json` e capturas.
Chromium headless, build produtivo por servidor HTTP temporário próprio.
Login/sessão e consultas vazias interceptados **somente no navegador**:
não são prova de autenticação/API nem mocks no produto. Instrumento
temporário removido; servidor e navegadores próprios encerrados.

Oito combinações: 1440 expandida/trilho, 768 trilho/expansão manual,
390/320 drawer; mais 768 trilho/320 drawer com movimento reduzido.
Alternância por Espaço mantém foco; drawer por Enter/Escape restitui foco.
Sem erro JS, overflow horizontal da página, distorção ou sobreposição
da marca com controle. Blocos 56/84/56, símbolo no topo central da caixa útil
(excluída borda direita de 1 px), controle a 40 px/intervalo 8 px preservados.
Leitura visual das capturas 1440 expandida, 768 trilho/expandida,
390 drawer e 320 drawer reduzido. O recorte não certifica os módulos:
em 768 com sidebar manualmente expandida, cards do painel mostram texto
próximo/sobreposto ao ícone; área preexistente fora deste bloco, não alterada.

Caixa externa **não** é conteúdo visível: `getBBox()` dos SVGs originais
mostra logo em aproximadamente x=34,754/y=12,890/99,654 × 17,739 dentro de
168 × 45; símbolo x=4,254/y=8,742/23,492 × 13,872 dentro de 32 × 32.
Não houve crop, redesenho ou ampliação dos paths para preencher a caixa.
Protótipos usam os mesmos SVGs incorporados; produto usa arquivos locais,
título global e CSS compartilhado (divergência intencional aprovada).

No acesso, título `Vértice`, link MIME correto, HTTP 200 com
`image/svg+xml` e decodificação natural 32 × 32 confirmados. As tentativas
iniciais de captura da interface ficaram obstruídas/não localizaram a janela;
captura geral descartada. Inspeção final isolou a janela própria pelo título,
com perfil Chromium temporário novo: **símbolo visível na aba ao lado de
“Vértice”**, conferido visualmente em `aba-isolada.png`. Esta é evidência da
pintura da aba, separada de HTTP/decodificação. Não certifica o cache/perfil
habitual da usuária nem Firefox/Safari; conferência manual ainda necessária.
Tentativas iniciais do instrumento falharam por seletor cujo nome muda ao
alternar e por medir durante transição; corrigido somente instrumento.
Não houve falha produtiva deduzida dessas tentativas nem repetição do build.

## Inventário F6-IN-08

Todos os templates abaixo estão em `app/frontend/src/app/features/`.
Os títulos conservam h1 e ícone declarativo fora da troca de texto/estado,
decorativo (`aria-hidden`, sem foco), caixa 32 × 32 px, traço 1,7 e cor
`#B8CABD`, definidos em `src/styles/vertice.css`. Gap ícone/título de 16 px;
cabeçalhos autenticados usam 16 px após breadcrumb e 8 px antes da descrição,
sem margens somadas, com respiro externo 40/32 px (desktop/mobile).

- `acesso/login.component.html`: “Bom ter você aqui.” → LogIn;
  `registro.component.html`: “Crie seu espaço.” → UserPlus.
  Eye/EyeOff na senha. Respiro específico da autenticação: 32 px.
  Login/registro não recebem shell autenticado.
- `acesso/painel.component.html`: “Visão geral” → LayoutGrid nos estados
  normal, zero/vazio, carregamento e erro. KPIs CarFront/FileText/Layers;
  retornos Clock; ações Undo2/Plus/ArrowRight.
- `frota/veiculos.component.html`: “Veículos” → CarFront;
  `veiculo-detalhe.component.html`: “Veículo [placa]” ou “Veículo” → CarFront,
  inclusive carregamento, indisponível/erro, sem foto/com foto/falha da foto.
  Plus/Eye/Pencil/Trash2/X/ArrowLeft nas ações. Foto privada não é ícone.
- `frota/grupos-planos.component.html`: “Grupos e planos” → Layers,
  breadcrumb conforme aba Grupos/Planos; CalendarDays/Gauge/Infinity nas
  modalidades; estados configurado/ausente/zero e drawers preservados.
- `pessoas/pessoas.component.html`: “Clientes”, “Condutores” ou
  “Vínculos PF–PJ” → Users; h1 e breadcrumb derivados juntos da aba,
  inclusive query suportada/reutilização, clique e teclado.
- `precos/precos.component.html`: “Preços e serviços” → BadgeDollarSign,
  breadcrumb conforme Taxas/Seguros/Combustíveis. ShieldCheck/Fuel pertencem
  aos cards, não substituem o ícone do h1. Configurado/ausente/zero e
  histórico/formulário preservados.
- `locacoes/alugueis.component.html`: “Aluguéis” → FileText; breadcrumb
  distingue Locações/Devoluções/Histórico. Consulta e ocultação continuam
  nos diálogos existentes, não são rotas novas.
- `locacoes/contratacao-locacao.component.html`: “Nova locação”/
  “Editar locação” → FilePlusCorner; retorno ArrowLeft, status e avisos
  reais preservados, inclusive resultado incerto.
- `locacoes/devolucao-locacao.component.html`: “Registrar devolução”/
  “Devolução concluída” → RotateCcw; retorno ArrowLeft.
  Prévia inicial/calculada/desatualizada, incerto/reautenticação, final e
  consulta final mantêm o título persistente.

Os nomes acessíveis pertencem aos controles, não aos SVGs. Editar/Excluir
reutilizam Pencil/Trash2 de 18 px, texto de 14 px, alvo mínimo 44 px e
handlers/bloqueios existentes; não reclassificam Consultar/Configurar/Ocultar.
Na tabela de taxas, ações continuam lado a lado também no celular com
rolagem local. Abas conservam setas circulares/Home/End, roving tabindex,
seleção única e painéis associados. Tabelas largas têm região nomeada/focável.

## Evidência produtiva histórica — F6-IN-02/09/10

Fonte detalhada: seções dos blocos 1–5 em
`docs/retomada-fase-6-refino-visual.md`. Os caminhos abaixo são relativos à
raiz do repositório; `.tmp/` contém evidência local, não publicação.

- **Shell / bloco 2:** `.tmp/verificacao/inspecao-bloco-2/`, arquivos
  `geometria-*.json` e `header-rolagem.json`; E2E final histórico
  `.tmp/verificacao/20261129-025653-102797/e2e.log`.
  Chromium: larguras 1440/1280/1279/1101/1100/1024/768/767/390/320;
  tela baixa 480 px, username sintético longo, alternância rápida e
  movimento reduzido. Sidebar 280/80 px; logo local 168 × 45 px (mesmos
  bytes do SVG aprovado (2)); blocos 56/84/56, margem da navegação
  36/16/16, controle desktop 44 px, chevron 20 px/traço 1,75.
  Header 75/56/71, base expandida 1 px acima do bloco da marca.
  Data/divisória/conta nessa ordem, data acessível completa de São Paulo
  com abreviação em 1100 px, avatar 28 px/conta 44 px e username em uma linha.
  Administrador no dropdown/nome acessível, não papel remoto.
  Proteção das rotas, 12 destinos/queries, seleção única, Configurações,
  tooltips, disclosure, logout real, drawer abaixo de 768 px,
  contenção/restituição de foco, inércia e limpeza de bloqueios exercitados.
  Diálogo real de grupo manteve rascunho/foco, sem salvar cadastro.
  Inspeções geométricas adicionais com interceptação sintética de login
  não são prova de autenticação; o E2E real é evidência separada.
- **Painel / bloco 3:** `.tmp/verificacao/inspecao-bloco-3/medidas.json`
  e `recaptura-estavel.json`: cinco estados × quatro larguras
  (1440/768/390/320), sem overflow ou erro JS observado, ícone/cor/respiro
  e retry por Enter com foco no título. Fixtures somente no navegador,
  fora do produto. E2E histórico `20261129-031627-112646/e2e.log`:
  dados reais A/B, tabela/indicadores e navegação por teclado.
- **Frota / bloco 4:** `.tmp/verificacao/inspecao-bloco-4/medidas.json`
  e `drawer-final.json`: 50 combinações lista/detalhe × cinco larguras,
  mais drawer final em 1440/768/390/320. Cabeçalho 16/8/16, respiro 40/32,
  ícone/cor, ausência de overflow, foco/Escape/restituição conferidos.
  Drawer 560 px limitado à viewport, rodapé visível e controles de 48 px.
  Inspeção usa fixtures no navegador, não demonstra a API.
  E2Es reais de foto/frota: oito passaram na primeira execução histórica;
  teste falho e editor alterado tiveram quatro passagens na repetição
  dirigida `20261129-095043-129577/e2e.log`. Não somar repetições como
  cenários novos. Concorrência/logout/falha só da foto do detalhe são
  cobertos pelo spec dirigido, não atribuídos integralmente ao E2E.
- **Demais módulos / bloco 5:** `.tmp/verificacao/inspecao-bloco-5/medidas.json`,
  86 combinações registradas em 1440/1100/1024/768/640/390/320,
  incluindo Vínculos, prévia calculada/desatualizada/incerto/reautenticação.
  Sem overflow ou erro JS observado; medidas 16/8/16, respiro 40/32,
  títulos 32 × 32 na cor exata. Devolução em duas colunas 52%/48% com
  gap 24 a partir de 1024; uma coluna abaixo. Filtros de aluguéis em
  4/2/1 colunas, ações abaixo com checkbox nativo.
  Drawers em 320 × 480: corpo rolável, footer na viewport, Enter/Escape/
  restituição. Checkbox operado por Espaço real, aplicação e limpeza.
  Família de cards branca/sálvia, raio 16, preços 20/32, ausência distinta
  de zero, valores/títulos longos e ações preservadas; sem hover clicável
  em cards de leitura. Seguros conservam formulário separado; combustível,
  histórico imutável e rodapé. Fixtures e instrumentação de signals só
  nessa inspeção, nunca no produto.
  Vitest histórico `20261129-100954-141558/front-testes.log`:
  104 testes/6 arquivos aprovados. Nenhum spec editado nesta consolidação.

### Limites e divergências intencionais

- CSS global/Tailwind 4.3.5, Manrope local e componentes `@lucide/angular`
  1.77.0 substituem CSS/fonte/SVG inline dos HTMLs. Não houve dependência
  nova. Marca continua SVG; fotos privadas continuam Blob autenticado.
- Sem banners, seletores de cenário, dados fictícios, gravação simulada
  ou mensagens de intenção no produto. Rotas/queries/logout são reais.
  IDs, nomes, mensagens/limites, ETag, guards e regras existentes preservados.
  Controles nativos não foram substituídos para animar painéis do sistema.
- F6-IN-10: CSS usa feedback 140 ms, disclosure 180, estrutura até 220,
  foco imediato, transições discretas progressivas e redução global.
  Histórico produtivo cobre interrupções/teclado/sobreposições no recorte
  descrito; não comprova cada estado em cada plataforma.
- Não há certificação exaustiva de todas as abas/estados, Firefox/Safari,
  leitor de tela, calendários de outros sistemas ou navegador real sem
  suporte às transições discretas. Evidência dos HTMLs é de planejamento,
  não completa lacunas da aplicação.
- Na consolidação do bloco 6 não havia build após alterações do bloco 5.
  O build verde do bloco 4 antecede essas alterações; compilação E2E em
  desenvolvimento não o substitui. Nenhum build extra foi autorizado
  pelo escopo explícito daquela sessão. Lacuna resolvida no bloco 7 acima.
- Passagem manual por teclado pela solicitante e aceite F6-01–F6-05
  continuam pendentes. Não declarar F6/v1 concluída.

## Execução produtiva histórica — bloco 6

### 6.1 — seleção e resultado

`scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'`, única execução pelo
verificador: **exit 1, 26m28s, 28 selecionados, 16 passaram, 12 falharam,
nenhum pulado**, Chromium/um worker.
Log: `.tmp/verificacao/20261129-121846-21721/e2e.log`.
Não apresentar esta execução como verde nem somar repetições como testes novos.

Títulos aprovados:

1. lista de aluguéis carrega protegida e aceita filtros de histórico
2. cadastro com foto em uma ação: sucesso 1440px
3. cadastro com foto em uma ação: falha 390px
4. cadastro com foto em uma ação: perdida 720px
5. gate CA-01/03: fotos locais reais isoladas A/B, anônimo, URL externa e sessão revogada
6. foto privada real e paridade do editor 1440px
7. foto privada real e paridade do editor 390px
8. foto privada real e paridade do editor 720px
9. foto: resposta perdida, reconciliação, conflito, leitura indisponível e sessão
10. J-03 real A/B: contratar, preservar preços, revisar e consultar por teclado em 1440px
11. J-03 real A/B: contratar, preservar preços, revisar e consultar por teclado em 390px
12. resposta perdida após commit mantém intenção, congela teclado e verifica a mesma chave
13. falha de cálculo permite retry e erro de campo recebe foco e associação
14. 401 na confirmação mantém tentativa e reautentica o mesmo ator antes do replay
15. edição concorrente exige recarga explícita sem repetir PUT ou perder saída
16. frota sem foto: cadastro, erros, filtro, agrupamento e exclusão por teclado

Títulos falhos nessa execução:

1. registro, login, logout, recarga e duas empresas nas duas origens
2. gate F5-04/06: volume privado inacessível não impede cadastro, locação, devolução e histórico
3. devolução incerta mantém intenção, congela teclado e recupera mesma chave após reautenticar
4. J-04 devolução real CA-08, final e nova ocupação por teclado em 1440px
5. J-04 devolução real CA-08, final e nova ocupação por teclado em 390px
6. grupos e três planos por teclado, recriação com novo ID e isolamento A/B
7. J-05 final e ocultação preservados, foco e resposta confirmada em 1440px
8. J-05 final e ocultação preservados, foco e resposta perdida em 390px
9. J-02 integrada: duas empresas preparam todos os cadastros sem foto ou aluguel
10. pessoas: clientes PF/PJ, próprio condutor, vínculos e bloqueio por teclado
11. preços: taxas fixa/diária, seguros independentes e histórico de combustível por teclado
12. shell cadastral protege rotas, navega em desktop/mobile e exige reautenticação após recarga

Excluídos, preservados e não executados:
“protótipo: paridade de cenários, teclado e dimensões previstas” e
“protótipo demonstra retirada e nova configuração por modalidade com outro ID”.

### Cobertura real de 6.1 — antes das correções

- **Acesso/painel:** título falho 1 atingiu registro/login A/B, credencial
  inválida com foco, CORS, armazenamento vazio, indicadores/isolamento
  A/B, tabela/links por teclado, geometria em cinco larguras e nova aba
  sem sessão. Logout/recargas posteriores não atingidos. O trace confirma
  esgotamento do limite global de 90 s; primeiro goto levou 26,104 s.
  Snapshot final tinha indicadores 1/1/2. Não demonstrada perda de sessão
  nem erro de dados.
- **Frota/detalhe/foto:** títulos aprovados 2–9 e 16 completaram cadastro
  sem foto, validação/duplicidade, consulta somente leitura de campos,
  fallback sem foto, retorno, filtro/agrupamento, edição/exclusão e os
  cenários privados de foto, recuperação/conflito/indisponibilidade/sessão.
- **Outros cadastros:** títulos falhos 6/9/10/11 pararam nas primeiras
  expectativas de título/botão. Não atribuir CRUD posterior a 6.1.
- **Contratação:** títulos aprovados 10–15 completaram J-03 desktop/mobile,
  confirmação/consulta/revisões, isolamento A/B, preservação de preços,
  resposta perdida com mesma chave, retry de cálculo/foco do erro,
  reautenticação e concorrência.
- **Devolução:** títulos falhos 3–5 não chegaram à tela de devolução.
  Títulos 7/8 fizeram prévia/confirmação HTTP 200, mas não consulta/
  ocultação pela UI após o filtro. Não equivale a jornada UI concluída.
- **Degradação:** título falho 2 atingiu 503 real, preservação da referência,
  cadastro sem foto/listagem e contratação HTTP; não devolução/histórico.
- **Shell:** título falho 12 atingiu geometria/breakpoints e parte das
  interações, mas parou ao esperar h1 antigo no início da navegação dos
  destinos. As evidências completas anteriores permanecem históricas.

### 6.2 — correções delimitadas e repetição

Somente testes existentes que falharam e `app/e2e/suporte/devolucao.ts`
foram editados: nomes contextuais vigentes, remoção do prefixo textual
“＋” onde o ícone passou a ser decorativo, capitalização dos filtros e
navegação real Locações na sidebar com abertura do drawer mobile.
Não editaram controles/nomes do produto para satisfazer testes.

O acesso passou a ter limite total 180 s, equivalente às outras jornadas
longas, sem aumentar o timeout das assertions, remover ações ou relaxar
expectativas. Documentação Playwright consultada via Context7 sobre
orçamento total versus timeout de assertions; o trace foi lido por ZIP/JSON
sem expor corpos/credenciais. A repetição é restrita aos 12 títulos falhos;
primeiro resultado: **exit 1, 8m21s, 12 selecionados, nove aprovados, três
falhos, nenhum pulado**, log
`.tmp/verificacao/20261129-124744-38423/e2e.log`.
Nenhum dos 16 aprovados repetido.

Passaram os títulos falhos 1–5 e 9–12 da lista de 6.1: acesso completo
(agora com logout/recargas), degradação real de fotos completa (devolução/
ocultação/histórico), devolução incerta (campos/navegação congelados,
reautenticação e mesma chave/ETag/corpo), J-04 desktop/mobile completos
(final, consulta imutável, foco/nova ocupação/atraso), J-02 A/B, pessoas,
preços e shell completo. Detalhe/contratação não foram reexecutados.

Falhas remanescentes:

- Grupos: `.font-mono` deixou de identificar o ID do plano; snapshot
  mostrava ID/configuração. Teste atingiu criação/edição, validações,
  três modalidades, preços/franquia, exclusão protegida e aba Planos,
  não recriação/ID novo nem isolamento final. Ajustado somente seletor
  para `.card-meta` no artigo do plano.
- J-05 nas duas larguras: após cancelar ocultação pela linha e abrir
  consulta, a ocultação acionada no drawer não manteve foco na confirmação.
  Atingidos filtro/total final/consulta imutável/documentos mascarados/
  rodapé e cancelamentos pela linha; não confirmação DELETE/reconciliação.
  O trace posteriormente mostrou `__playwright_target__` no botão da
  confirmação anterior fechada (sem `__playwright_dialog_open_`), enquanto
  a consulta estava modal. O seletor genérico de diálogo confundia
  superfícies na saída discreta. Restrito ao nome acessível
  `Locação ${dados.contrato.id}`, preservando assertions de foco.

Repetição final, somente três remanescentes:

```sh
scripts/verificar.sh --e2e --grep 'grupos e três planos por teclado, recriação com novo ID e isolamento A/B$|J-05 final e ocultação preservados, foco e resposta (confirmada|perdida) em (1440|390)px$'
```

**Exit 0, 2m12s, três selecionados/três aprovados, nenhum falho ou pulado**,
log `.tmp/verificacao/20261129-125851-45933/e2e.log`.
Grupos completou leitura do ID, exclusão/recriação com novo ID, precisão
no editor, contenção/restituição de foco e isolamento A/B. J-05 desktop/
mobile completou confirmação a partir da consulta, foco/teclado/bloqueio,
resposta confirmada/perdida/reconciliação e consulta dos ocultos preservando
o total final imutável e restrições de ações.

**Resultado consolidado: os 28 títulos produtivos tiveram passagem, em
três execuções distintas (16 + nove + três), não uma suíte inicialmente
verde.** As expressões reais de cada seleção estão na linha 3 dos logs
correspondentes; nenhum teste aprovado foi repetido. Nenhum teste/arquivo
Playwright novo ou spec Vitest criado/editado. Alterações desta sessão
limitadas a oito arquivos E2E existentes e esta documentação; nenhum
código produtivo, contrato, regra, dependência ou ferramenta alterado.

Scanner `scripts/verificar.sh --segredos`: aprovado, exit 0 inicialmente em
`.tmp/verificacao/20261129-122003-22756` e após mudanças reais dos testes em
`.tmp/verificacao/20261129-125857-46102`. Limita-se ao escopo do script,
não certifica todo arquivo ignorado/não rastreado ou histórico.

### Gate humano

Cobertura documentada de 6.3 concluída, mas passagem manual pela solicitante
ainda não obtida: por prudência, o checkbox 6.3 permanece pendente junto
com 6.5. Nenhum aceite F6-01–F6-05 presumido. A lacuna histórica de build
posterior ao bloco 5 foi resolvida no complemento 7, sem novo aceite humano.
