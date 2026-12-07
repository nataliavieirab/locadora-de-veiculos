# Evidências do Apply — redesign-vertice

## Aceite exclusivamente local — 07/12/2026

Após a conclusão das verificações e disponibilização da interface/API
locais, a solicitante concedeu **aceite local explícito via `question`**,
com as evidências e limitações registradas. Não se inventam passagens
manuais específicas não relatadas. Autorizados commits, push e PR Ready
for review após os gates finais; não são autorização de Sync/Archive,
merge, homologação em produção ou publicação.

## Complemento — regressão real em 07/12/2026

- Recuperação do stash conferida byte a byte; histórico abaixo preservado.
  Registros de inspeções com respostas sintéticas continuam identificados.
- `scripts/preflight.sh --subir`: aprovado após corrigir o falso positivo
  de patch do SDK; o resolvedor respeita o `latestPatch` já configurado.
  SQL Server local iniciado e saudável, sem alterar o `global.json`.
- `scripts/verificar.sh --backend`: build com zero avisos/erros;
  102 testes de domínio e 66 de aplicação aprovados (168 total).
  Logs `.tmp/verificacao/20261207-125603-14530/`.
- `scripts/verificar.sh --e2e --grep '^(?!.*protótipo)'`:
  **29 testes produtivos aprovados em 13m28s**, com API e SQL Server reais,
  sem reaproveitar servidor externo. Inclui acesso/isolamento, cadastros,
  fotos privadas/degradação, contratação, devolução, histórico, shell e tema.
  Logs `.tmp/verificacao/20261207-125652-15680/e2e.log`.
- Após essa execução, a solicitante autorizou corrigir dicas hoveráveis e
  atualização de data sem navegação. Código/testes alterados somente depois
  de terminar a suíte, sem hot reload durante a execução.
  Não apresentar o resultado anterior como prova dos novos passos.
- Primeira versão das correções: 23 unitários dirigidos e build aprovados;
  E2Es de acesso, shell e tema **3/3 aprovados** em 4m45s.
  `.tmp/verificacao/20261207-131318-24318/e2e.log`.
- Ajustados depois Escape por hover com foco externo e ponte sem
  sobreposição sobre o acionador: **299 unitários/25 arquivos aprovados**
  e **build final aprovado**, logs
  `.tmp/verificacao/20261207-131938-27418/front-testes.log` e
  `.tmp/verificacao/20261207-132145-28728/front-build.log`.
- E2Es finais desses detalhes: **tema aprovado/shell falhou**,
  `.tmp/verificacao/20261207-132206-28947/e2e.log`.
  Snapshot confirmou botão “Expandir navegação” após recolher; o teste
  novo ainda procurava “Recolher navegação”. Corrigido somente o
  localizador, preservando checagem dos nomes/estado e clique na borda
  inferior.
- Primeira repetição do shell: falhou por contaminação do ensaio de
  padrões por largura com a preferência manual gravada pelos cliques
  novos (280 px preservados em vez do padrão de 80 px).
  `.tmp/verificacao/20261207-132521-30710/e2e.log`.
  Checagem de clique movida somente no teste para o trecho manual, depois
  do loop de padrões; expectativas originais intactas. Segunda repetição
  apenas do shell **aprovada, 1/1 em 2m58s**,
  `.tmp/verificacao/20261207-132843-32526/e2e.log`, sem nova alteração
  de produto. Não apresentar as tentativas falhas anteriores como verdes.
- Via `question`, a solicitante escolheu **inspecionar primeiro**.
  Aceite local ainda pendente; testes automatizados não são aceite humano.
  Commit, push e PR autorizados somente após esse aceite e os gates finais.
- OpenSpec estrito, diff sem erros de whitespace e scanner aprovados após
  o complemento. Scanner limitado ao escopo do script; não é auditoria
  universal.

## Cobertura funcional

- **J-01 / RF-20 / CA-01 e CA-13:** raiz direta e recarregável, CTAs de acesso e cadastro, sessão válida em memória, guarda de deep links e prévia sem foco interno nem chamadas privadas. Login e registro conservam Signal Forms, ordem dos campos, validação e mensagens reais. O teste de registro confirmou o POST existente, a volta ao login com aviso e a ausência de login automático. O teste direcionado de tema conferiu Enter/Espaço, Escape, foco, campo preenchido, navegação e retorno ao escuro após recarga.
- **J-02 / CA-02–05:** abas e queries existentes, vínculo PF–PJ sem query nova, filtro de condutor por cliente, editor de planos e distinção de zero e ausência verificados. Frota: filtros, drawer, bloqueio durante aluguel e consulta somente leitura com três estados de foto. A leitura usada pelo Angular conserva o ID e o token; a imagem renderizada usa Blob e uma visita sem sessão não faz requisição de foto. Preços: formulário de seguros separado, histórico sem edição e ações de taxas lado a lado em tabela com rolagem local.
- **J-03 e J-04 / CA-06–09 e CA-12:** formulário e prévia lado a lado a partir de 1024 px e empilhados abaixo. Os specs cobriram revalidação, confirmação, resposta incerta, reautenticação e gates. A caução continua identificada em separado, sem integrar o total.
- **J-05 / CA-07 e CA-10:** filtros na ordem prevista e limpeza incluindo o checkbox; consulta de contrato e proteção dos dados históricos; diálogo de confirmação para ocultação. O painel preserva cálculo de atraso por instante, retornos no dia civil de São Paulo, paginação, falha parcial e estimativa sem caução.
- **DT-39–41 / CA-11 e CA-13:** breakpoint do drawer em 768 px e padrão desktop em 1280 px, largura de 280/80 px, teste em tela baixa, Escape interno, foco devolvido ao acionador visível e nenhum bloqueio de rolagem/inércia residual. O teste cruzou o breakpoint com editor de negócio aberto e conservou o rascunho. Contraste amostrado de texto: mínimo 6,00:1 no escuro e 5,00:1 no claro; limites essenciais/foco: 3,74:1 e 3,44:1, respectivamente, com e sem o efeito de vidro.

## Diferenças intencionais de referência

- O Angular conserva data de São Paulo, identidade da sessão, consultas e valores recebidos da API. Cenas com dados sintéticos foram produzidas com respostas HTTP interceptadas apenas no navegador de teste. A ilustração da home não contém placas, nomes, preços nem controles; usa os indicadores ilustrativos autorizados.
- Login e registro usam alternador por ícone, mensagens de acesso e documentação de campos da aplicação; não incluem os seletores de cenários do protótipo. Densidade e altura total variam quando há avisos, erros ou ações operáveis com alvos maiores.
- Preservam-se as ações, transições, foco, tabelas, diálogos, modalidades e destinos do Angular. Nas superfícies sem quadro direto, a comparação usa shell de Visão geral, abas/tabela de Pessoas e Frota, cartões de Planos e os campos do cadastro. A contratação apresenta duas colunas a partir de 1024 px conforme a tarefa do Apply; seu HTML de referência ainda contém uma regra visual antiga que empilha até 1279 px.
- O ZIP final é identificado pelo SHA-256 registrado no design; o favicon local de 96 × 96 coincide com seus bytes. As fontes WOFF2 e as licenças são locais. Os HTMLs de referência usam utilitários Tailwind compilados com 4.2.4 e CSS nativo nas áreas administrativas; o Angular conserva Tailwind 4.3.5, Lucide Angular 1.77.0 e os componentes já estabelecidos.

## Comparação visual

- Foram comparadas as 12 superfícies Angular com os HTMLs aprovados, em claro e escuro, a 320, 390, 767, 768, 1023, 1024, 1279, 1280, 1440 e 2000 px; altura de 550 px no ensaio de 1024 px. Nenhuma das 240 combinações gerou rolagem horizontal no documento Angular.
- 56 montagens lado a lado a 390 e 1440 px, com os quadros diretos do ZIP para Home, Login, Registro, Visão geral, Frota, Clientes e Planos, e com capturas dos estados de Seguros e Combustíveis. O diretório local `.tmp/verificacao/redesign-vertice/` reúne as montagens `*-lado-a-lado.png`, `estilos-computados.json` e `contraste.json`.
- A 1440 px, o header administrativo mediu 80 px e os títulos administrativos mediram 30/38 px com peso 550 nos dois lados. O título da Home mediu 52 px, peso 450 e topo a 136 px. Os títulos de acesso coincidiram em 36/41,4 px com peso 500; o conteúdo produtivo ocupa altura diferente da versão com controles de revisão. A parte administrativa conservou rolagem local das tabelas e abas; posição e altura das linhas dependem dos dados, estados e alvos reais.
- A inspeção lado a lado levou a ajustes na lateral da prévia pública, no card da listagem de Pessoas, na largura do seletor e na posição das ações em Planos e na separação visual da caução na prévia vazia de devolução.
- Em Planos, o seletor mediu até 420 px; os cards passaram de uma para três colunas a partir de 1280 px. Editar e Excluir aparecem junto ao preço, como no HTML aprovado. O diálogo abriu por Enter e devolveu o foco a Editar após Escape nos dois temas.

## Limites da verificação

- A comparação local não é homologação. A suíte E2E padrão recusou iniciar porque a porta 5285 já estava ocupada. O spec de tema passou usando o servidor Angular isolado; as demais verificações no navegador usaram o frontend real e respostas sintéticas compatíveis com os contratos.

## Verificações executadas por área

- `scripts/preflight.sh`: SDKs, OpenSpec, Docker e conexão local disponíveis. O aviso de working tree correspondia aos artefatos locais do Propose.
- `scripts/verificar.sh --front --include …`: home (2 testes); acesso/interceptor/sessão (28); shell, Aluguéis e Pessoas na migração do breadcrumb (56); shell após ajustes de foco (19); painel (17); frota/foto (63); Pessoas e Grupos/Planos (56); Preços e Aluguéis (45); contratação/devolução (30). Os grupos se sobrepõem; os totais não devem ser somados.
- `URL_API_PUBLICA=https://api.example.invalid VITEST_MAX_WORKERS=3 scripts/verificar.sh --front --front-build --segredos`: 294 testes aprovados em 24 arquivos; build de produção e checagem de segredos aprovados. Logs em `.tmp/verificacao/20261202-202427-283653/`.
- `openspec validate redesign-vertice --strict` e `git diff --check`: passaram.
- `scripts/verificar.sh --integracao --sem-build --filtro 'FullyQualifiedName~LeituraRevalidaSessaoEReferenciaAposIoENegaTenantExcluidoEAnonimo'`: 1 teste aprovado com SQL Server local. A consulta da foto recusa acesso anônimo e fora da empresa.
- Chromium com zoom nativo de 200% acionado pelo atalho do navegador: 12 telas em cada tema, viewport inicial de 1280 px efetivos passando a 640 px CSS e DPR de 1 a 2. Checagem de ausência de rolagem horizontal da página e alvo do alternador de tema.
- Home a 320 px nos dois temas: sem rolagem horizontal, com transições desativadas em `prefers-reduced-motion: reduce`; contraste da lateral ilustrada, da seleção e do CTA secundário entre 7,14:1 e 12,89:1.
- Menu móvel a 390 × 500 px nos dois temas: Enter abriu com foco em Fechar menu; Escape devolveu o foco ao acionador. Com movimento reduzido não houve animação, transição ou transformação do menu.
- Build estático local: verificadas a raiz, as rotas públicas e três deep links protegidos, além de 404 para exclusões do fallback em API, fontes, imagens, scripts e media. Verificação via servidor HTTP local que aplica a configuração publicada no artefato; não é teste na infraestrutura hospedada.
