# interface/identidade-navegacao Specification

## Purpose

Define a identidade Vértice e a navegação administrativa consistente entre autenticação e módulos, preservando acessibilidade e jornadas existentes.

## Requirements

### Requirement: F6-IN-01 — Identidade visual comum
A interface SHALL apresentar Vértice e Gestão de locadoras, com cores, tipografia, foco e estados coerentes com a referência visual e suas adaptações, em português e sem renomear contratos técnicos.

#### Scenario: Acessar rotas com a mesma identidade
- **WHEN** o administrador percorre autenticação e rotas autenticadas
- **THEN** encontra a identidade Vértice e controles com a mesma linguagem visual, sem alteração das regras de negócio

#### Scenario: Reconhecer a identidade na aba do navegador
- **WHEN** a aplicação é aberta na autenticação ou em uma rota autenticada
- **THEN** o título global do documento SHALL ser `Vértice`, substituindo `Locadora`, sem serviço novo ou renomeação de contratos técnicos
- **AND** SHALL declarar favicon local `favicon-vertice.svg`, de tipo `image/svg+xml`, distribuído pelo frontend em `app/` a partir do recurso homônimo de `docs/referencias-visuais/figma-vertice/`
- **AND** SHALL utilizar os bytes da nova fonte de 34 × 34 fornecida para o bloco 8, conforme hash no design, preservando seu fundo incorporado e dimensões nativas, sem recoloração ou redesenho; evidências do recurso anterior não comprovam esta substituição
- **AND** o SVG SHALL carregar sem dependência externa, scripts ou referência ao diretório de documentação em runtime; a inspeção SHALL distinguir carregamento do recurso de renderização efetivamente observada na aba e declarar limitações de navegador/cache

### Requirement: F6-IN-02 — Shell administrativo
Toda rota autenticada SHALL usar o mesmo shell Vértice com sidebar, Header fixo compacto e breadcrumbs. A conta SHALL substituir chip isolado e conta no rodapé por avatar de iniciais, username e dropdown Sair da conta; Administrador fica no dropdown e na identificação acessível, conforme F6-IN-09. A data SHALL ser atual em America/Sao_Paulo, sem consulta remota. A identidade MUST permanecer apenas em memória, descartada com a sessão.

#### Scenario: Identificar a sessão sem criar perfil
- **WHEN** o administrador entra e abre uma rota autenticada
- **THEN** o Header mostra as iniciais derivadas do username informado no login e, no desktop, esse username em uma linha, sem consultar papel remoto, criar cadastro de perfil ou exibir identidade demonstrativa
- **AND** Administrador SHALL permanecer como rótulo fixo no dropdown e na identificação acessível da conta, sem segunda linha no acionador; no mobile, o acionador mostra apenas avatar e o dropdown conserva username e Administrador completos
- **AND** o username MUST ser guardado apenas em memória após confirmação do login e descartado no mesmo ciclo de vida das credenciais, sem storage ou cookies

#### Scenario: Ver o dia atual sem consultar a API
- **WHEN** o administrador abre uma rota autenticada
- **THEN** o Header fixo mostra o dia da semana e a data do dia civil atual em America/Sao_Paulo imediatamente antes da conta, à direita e em uma linha; acima de 1100 px usa texto por extenso e até essa largura usa abreviação visual, conforme F6-IN-09
- **AND** a leitura acessível SHALL conservar dia e data completos sem anúncio duplicado da versão abreviada; MUST NOT usar a data desenhada no quadro
- **AND** o cálculo SHALL ser local, sem criar endpoint, campo ou consulta e sem usar o fuso do dispositivo

#### Scenario: Encerrar acesso
- **WHEN** o administrador aciona Sair da conta sem gate existente de saída ativo
- **THEN** o logout existente é executado, a identidade local é descartada e eventual revogação remota não confirmada mantém o aviso existente

#### Scenario: Preservar operação protegida antes do logout
- **WHEN** o administrador tenta Sair da conta durante envio, confirmação ou resultado incerto que já bloqueie a saída da tela
- **THEN** a aplicação MUST impedir logout antes de chamar o serviço, revogar a sessão, limpar identidade/credenciais ou iniciar a navegação de logout
- **AND** SHALL informar o impedimento de forma acessível e preservar dados e intenção pendente, sem criar bloqueio genérico para qualquer formulário preenchido nem nova confirmação de descarte
- **AND** após a liberação do gate, logout SHALL exigir nova ação explícita; MUST NOT executar automaticamente a tentativa anterior
- **AND** esta proteção MUST NOT impedir expiração, revogação externa ou reautenticação já existentes; o logout permitido conserva o serviço e o aviso de revogação remota não confirmada

### Requirement: F6-IN-03 — Navegação contextual
A sidebar SHALL abrir as páginas e abas existentes para Visão geral, Locações, Devoluções, Histórico, Veículos, Grupos, Planos, Clientes, Condutores, Taxas e serviços, Seguros e Combustíveis. Abas e estado inicial de aluguéis MUST ser endereçáveis pela query da rota.

#### Scenario: Abrir cadastro na aba correta
- **WHEN** o administrador escolhe Planos, Condutores ou uma configuração
- **THEN** a página existente abre na aba correspondente, inclusive em navegação entre itens que compartilham a mesma rota, com indicação ativa coerente

#### Scenario: Abrir devoluções e histórico
- **WHEN** o administrador escolhe Devoluções ou Histórico
- **THEN** abre a lista existente de aluguéis em EmAberto ou Concluido respectivamente, preservando os outros filtros suportados e a consulta de ocultos

#### Scenario: Menu em viewport estreita
- **WHEN** o administrador usa largura inferior a 768 px
- **THEN** a sidebar se apresenta como drawer modal sobreposto, conforme F6-IN-09, operável por teclado, com conteúdo em uma coluna e acesso a todos os destinos

### Requirement: F6-IN-04 — Autenticação fiel e real
Login e registro SHALL seguir o layout dos protótipos, preservando campos, mensagens reais, validações e limites existentes. Registro MUST exigir somente usuário, e-mail e senha e continuar conduzindo ao login após criação.

#### Scenario: Credencial inválida ou limite
- **WHEN** login ou registro recebem erro de credencial, campo ou limite
- **THEN** apresentam a mensagem real já usada pela aplicação, com resumo focável e associação textual aos campos pertinentes, sem copiar a mensagem demonstrativa do quadro

#### Scenario: Aplicar a logo fornecida no painel de acesso
- **WHEN** login ou registro é apresentado em largura a partir de 768 px
- **THEN** o painel verde SHALL utilizar a nova `logo-vertice.svg` local, conforme hash no design, em lugar da marca textual improvisada e sua assinatura separada, sem duplicar nome/descritor no bloco da marca
- **AND** SHALL preservar o fundo incorporado, cores, paths e proporção; esquerda 9,333% e topo 5% do painel, largura `min(240px, 72cqw)`, altura automática limitada a 14cqh, conteúdo contido e alinhado à esquerda/topo sem deformação
- **AND** SHALL preservar textos editoriais, acento, ciclo, rodapé, campos, mensagens, validações, navegação e foco existentes; a logo MUST NOT introduzir link, ação ou item de tabulação e SHALL ter alternativa “Vértice — Gestão de locadoras”
- **WHEN** a largura é inferior a 768 px
- **THEN** painel e logo SHALL permanecer ocultos juntos, sem realocação da marca na coluna do formulário

### Requirement: F6-IN-05 — Preservar contratos de interação
A pele MUST preservar id, papel, nome acessível e ordem de tabulação dos controles já cobertos por teste, salvo mudança explicitamente necessária da navegação e os rótulos dos filtros de aluguéis definidos em F6-IN-07 (“Incluir Ocultos”, “Limpar Filtros” e “Aplicar Filtros”). Drawers e diálogos MUST conservar contenção e restituição de foco, fechamento e proteção de dados pendentes.

#### Scenario: Operar editor existente
- **WHEN** o administrador abre, preenche e fecha um drawer ou diálogo de cadastro
- **THEN** mantém os campos e o comportamento atuais, com rótulos persistentes, foco visível e erros identificáveis sem depender de cor

### Requirement: F6-IN-06 — Reutilizar primitivos nos demais módulos
Grupos, planos, pessoas, vínculos, preços, contratação e devolução SHALL usar shell e primitivos comuns sem mudar fluxos ou campos. Condutores SHALL expor o filtro clienteId já suportado. Aluguéis SHALL preservar estado, veículo, intervalo de saída e incluir ocultos.

#### Scenario: Usar cabeçalho sem linha de apoio redundante
- **WHEN** o administrador abre uma rota autenticada ou alterna suas abas e estados
- **THEN** SHALL encontrar breadcrumb antes do conjunto título com ícone e descrição, sem linha categórica adicional entre breadcrumb e título, como “Frota”, “Configurações” ou “Contratação/Ajuste de contrato”
- **AND** SHALL preservar o breadcrumb contextual, h1, ícone, descrição abaixo do título, status e avisos funcionais; esta remoção MUST NOT atingir login/registro, rótulos de seções, drawers ou mensagens de contrato
- **AND** todos os cabeçalhos autenticados SHALL manter 16 px entre o fim do breadcrumb e o início do conjunto título/ícone, 8 px entre esse conjunto e a descrição e 16 px horizontais entre ícone e título, no desktop e no celular; h1 e contêiner do título SHALL ter margens verticais zeradas, sem soma residual de margens de parágrafos ou do título em flex
- **AND** em grupos/planos e preços/serviços, as ações de cabeçalho SHALL seguir o alinhamento central desktop de Visão geral e o mesmo ritmo vertical para conteúdo equivalente; em largura inferior a 768 px ficam depois do conjunto título/descrição, alinhadas à esquerda
- **AND** na contratação, “Voltar para aluguéis” SHALL ficar nas ações à direita do conjunto título/descrição no desktop e depois desse conjunto, alinhado à esquerda, abaixo de 768 px; MUST preservar seu comportamento e os status/avisos de nova locação e edição, sem controle intermediário entre breadcrumb e título
- **AND** esses cabeçalhos de conteúdo SHALL manter altura natural, permitindo quebra de textos e ações sem recorte ou overflow da página; MUST NOT impor coordenada absoluta ou altura fixa comum a textos e composições diferentes, nem confundi-los com a barra superior de 75/56/71 px de F6-IN-09
- **AND** a aplicação SHALL reutilizar o padrão compartilhado da decisão 6.5 nas tarefas existentes, sem copiar CSS/JavaScript demonstrativo nem manter atualizações de uma linha removida
- **AND** a conferência produtiva de 6.4 SHALL registrar as medidas 16/8/16 px por superfície, inclusive abas/estados e desktop/celular; a evidência dos HTMLs MUST NOT substituir implementação ou aceite da aplicação

#### Scenario: Separar o cabeçalho do conteúdo sem expandir seus intervalos internos
- **WHEN** uma página autenticada é exibida, inclusive ao alternar abas ou estados
- **THEN** SHALL manter 40 px a partir de 768 px e 32 px abaixo disso entre a caixa final do cabeçalho completo e a caixa do primeiro conteúdo visível, seja abas, filtros, cards, formulário, carregamento, erro ou aviso funcional
- **AND** o limite inferior do cabeçalho SHALL incluir as ações empilhadas no celular; elementos vazios/ocultos MUST NOT produzir espaço adicional e a devolução MUST NOT acumular margens do cabeçalho interno e de seu contêiner externo
- **AND** SHALL preservar os intervalos internos autenticados de 16/8/16 px, a altura natural, a ordem dos controles, a posição das ações e os espaçamentos internos de abas, cards, formulários e drawers; MUST NOT usar altura fixa, posicionamento absoluto ou espaçadores vazios para obter o respiro
- **WHEN** a página de login ou registro é exibida
- **THEN** SHALL manter 32 px após a descrição em todas as larguras, até o primeiro campo ou o aviso global de erro quando presente, preservando o espaçamento interno de seu cabeçalho
- **AND** um aviso global de autenticação SHALL iniciar o conteúdo; o intervalo subsequente até os campos permanece o existente de 28 px, sem somar novamente o token de cabeçalho
- **AND** o Apply SHALL estabelecer o token compartilhado na tarefa 1.3, integrar autenticação em 2.4/2.5 e demais superfícies em 3.5/4.x/5.x, e registrar medidas e conferência visual na aplicação em 6.4, sem substituir evidência produtiva pelos HTMLs

#### Scenario: Manter ações de taxas lado a lado no mobile
- **WHEN** o administrador consulta a tabela de taxas/serviços em qualquer largura, inclusive abaixo de 768 px
- **THEN** Editar e Excluir SHALL permanecer na mesma linha, nessa ordem, sem quebra ou encolhimento de ícones/rótulos e com alvos mínimos de 44 px
- **AND** a tabela SHALL usar sua rolagem horizontal local quando necessária, mantendo ações e foco acessíveis sem overflow da página; esta exceção MUST NOT impor ausência de quebra aos demais grupos de ações
- **AND** a tarefa 5.3 SHALL implementar esta composição e as verificações existentes de 5.6 e a consolidação 6.4 SHALL conferir paginação, exclusão protegida, teclado e restituição de foco, sem nova suíte

#### Scenario: Filtrar condutores
- **WHEN** o administrador seleciona um cliente na aba de condutores
- **THEN** vê a lista paginada restrita por clienteId, sem introduzir busca textual ou filtro por tipo de cliente

#### Scenario: Usar o mesmo container de abas em todas as superfícies
- **WHEN** o administrador abre qualquer tela com container equivalente de abas, incluindo pessoas/vínculos, grupos/planos e preços/serviços
- **THEN** SHALL encontrar o padrão único das referências `grupos-planos.html` e `precos-servicos.html`: altura de 48 px, cantos superiores de 8 px, intervalo de 8 px, borda inferior discreta e aba selecionada com fundo `#E9EEDF` e indicador floresta de 3 px recuado 16 px nas laterais, com raio de 4 px
- **AND** o padding horizontal SHALL ser 24 px, reduzido para 16 px abaixo de 768 px; rótulos não quebram nem encolhem e o container permite rolagem horizontal local, sem overflow da página
- **AND** hover, pressionamento, foco e movimento reduzido SHALL seguir F6-IN-10, mantendo o indicador da seleção e foco perceptível sem recorte pelo container
- **AND** a aplicação SHALL reutilizar o padrão compartilhado no Apply, não apenas reproduzi-lo nos HTMLs

#### Scenario: Alternar abas por clique e teclado sem perder contexto
- **WHEN** o administrador clica em uma aba ou usa Setas esquerda/direita, Home ou End no tablist horizontal
- **THEN** SHALL ativar uma única aba e seu painel associado, com `aria-selected`, `aria-controls` e `aria-labelledby` coerentes; somente a aba selecionada participa da sequência de Tab
- **AND** as setas SHALL selecionar e focar imediatamente a aba anterior/seguinte com retorno circular; Home/End selecionam e focam a primeira/última; a aba focada fica visível na rolagem local, sem animação obrigatória
- **AND** título/breadcrumb quando contextuais, navegação e queries já suportadas SHALL acompanhar a seleção, sem criar rota/query para Vínculos PF–PJ
- **AND** a troca MUST NOT transformar carregamento ou erro em sucesso, descartar dados pendentes ou contornar gates; filtros, paginação e regras próprios de cada módulo continuam com seus contratos existentes

#### Scenario: Contratar e devolver com a nova pele
- **WHEN** o administrador percorre contratação ou devolução
- **THEN** mantém passos, guards, estimativa, caução separada, campos e confirmações existentes, sem fluxo novo em três passos ou reorganização da devolução

#### Scenario: Reconhecer a mesma família de cards de cadastro e configuração
- **WHEN** o administrador consulta cards de grupos, planos, seguros ou combustíveis
- **THEN** SHALL encontrar superfície branca, borda de 1 px `#D7DDD5`, raio de 16 px, sombra discreta estática e cabeçalho sálvia sólido `#E9EEDF`, sem cores por categoria ou decoração promocional
- **AND** padding e intervalo entre cards SHALL ser 24 px no desktop e 16 px abaixo de 768 px; títulos Manrope 20 px semibold, preço principal 32 px semibold e preço subordinado de modalidade de grupo 20 px semibold, com unidades/condições em 14 px e IDs/badges/datas em 12 px com contraste de apoio forte
- **AND** identidade principal SHALL usar ícone decorativo em caixa 44 × 44 px, raio 12 px, fundo floresta e traço lima; modalidades internas usam caixa 36 × 36 px, fundo neutro e traço floresta, sem sugerir prioridade comercial por cor
- **AND** a implementação SHALL reutilizar tokens/classes de anatomia, preço, estado e ação conforme decisão 6.3 do design, sem biblioteca nova ou componente universal que imponha conteúdo inexistente

#### Scenario: Operar ações recorrentes sem tornar o card clicável
- **WHEN** o administrador aponta, pressiona ou foca uma ação de card
- **THEN** Editar/Configurar SHALL usar secundário discreto e Excluir tratamento destrutivo, com raio 8 px, texto/ícone e alvo mínimo 44 px; ações de rodapé têm mínimo 48 px e primeiro preço/configuração em fundo claro
- **AND** o card de leitura MUST NOT elevar, deslocar ou adquirir cursor de clique no hover; somente controles recebem feedback, sem mover botão/seta ou alterar o alvo
- **AND** foco floresta/halo lima, movimento reduzido e estados desabilitados SHALL seguir F6-IN-10; desabilitados não recebem feedback de ativação

#### Scenario: Distinguir ausência de configuração e preço zero
- **WHEN** plano, seguro ou combustível está configurado, sem configuração ou com preço zero explícito
- **THEN** SHALL apresentar o mesmo padrão de badge textual de estado; ausência mostra “Não configurado” e borda externa tracejada, enquanto zero permanece preço configurado
- **AND** modalidades internas de grupo SHALL manter seu texto de ausência sem badge/caixa redundante; valores, unidades e condições não são cortados nem têm precisão alterada pelo refinamento

#### Scenario: Reconhecer Editar e Excluir em qualquer superfície
- **WHEN** o administrador encontra uma ação existente de Editar ou Excluir em card, coluna de ações de tabela ou drawer de consulta
- **THEN** SHALL encontrar o padrão dos cards de `grupos-planos.html`: Editar com fundo branco, borda `#D7DDD5` e texto `#173C35`; Excluir com fundo/borda transparentes e texto `#A7352D`
- **AND** ambas SHALL ter raio de 8 px, padding de 10 px vertical e 12 px horizontal, alvo mínimo de 44 × 44 px, texto Manrope 14 px/600/1,45, ícone decorativo de 18 px e intervalo interno de 8 px; grupos de ações usam intervalo de 8 px e permitem quebra sem alterar a ordem
- **AND** rótulos específicos como “Editar contrato”, IDs, nomes acessíveis, handlers, confirmação, bloqueios e ordem de tabulação MUST permanecer; Visualizar, Consultar, Configurar, Ocultar e outras ações MUST NOT ser reestilizadas por esta padronização, nem acrescentadas onde não existam

#### Scenario: Interagir com as ações padronizadas sem contornar bloqueios
- **WHEN** o administrador aponta, pressiona ou foca Editar ou Excluir, inclusive em tabelas roláveis e em largura reduzida
- **THEN** Editar SHALL usar hover `#EDF2E4` com borda `#96AA93` e pressionamento `#DFE8D2` com borda `#60785F`; Excluir SHALL usar hover `#FBECE6` com borda transparente e pressionamento no mesmo fundo com borda `#A7352D`
- **AND** foco imediato floresta/halo lima, feedback de 140 ms, redução de movimento e ausência de deslocamento SHALL seguir F6-IN-10; ícones acompanham a cor do texto, ficam ocultos da árvore acessível e não recebem foco
- **AND** controles desabilitados SHALL conservar o bloqueio nativo existente, opacidade reduzida e ausência de feedback de ativação; a pele MUST NOT tornar exclusão protegida disponível
- **AND** tabelas SHALL conservar semântica, campos e rolagem horizontal local quando necessária, sem recorte de rótulos/foco ou overflow da página; a aplicação futura SHALL reutilizar o primitivo compartilhado, sem copiar JavaScript demonstrativo

### Requirement: F6-IN-07 — Fidelidade ao protótipo da superfície
Cada superfície do refinamento SHALL seguir o protótipo HTML revisado registrado para ela no design da change, preservando campos, fluxo e o tipo de superfície já usado, drawer ou diálogo.

#### Scenario: Usar os HTMLs aprovados como referência definitiva
- **WHEN** uma superfície aprovada é implementada ou comparada com a aplicação
- **THEN** sua apresentação, responsividade, estados e interações visuais SHALL seguir o HTML aprovado desta change e as adaptações produtivas já aprovadas, não o Figma, PNGs ou README de referências
- **AND** as referências anteriores MUST NOT sobrepor o HTML nem preencher lacunas sem esclarecimento; regras de negócio, segurança e contratos reais continuam preservados
- **AND** sidebar, abas, drawers e demais interações aprovadas SHALL funcionar com dados, navegação e serviços reais; dados fictícios, seletores de revisão e gravações simuladas MUST NOT entrar no produto nem justificar a omissão dessas interações

#### Scenario: Obter informação real que não consta na resposta atual
- **WHEN** uma informação necessária à superfície aprovada não pode ser obtida pelas consultas existentes
- **THEN** a aplicação SHALL obtê-la por ajuste mínimo e compatível de leitura sobre os dados existentes, conforme DT-33, sem substituir a informação por exemplo fictício ou omitir o elemento aprovado silenciosamente
- **AND** campos aditivos de resposta ou consulta de leitura específica SHALL ser limitados à necessidade demonstrada, sem alterar regras, cálculos, escritas, schema ou autorização e sem criar funcionalidade nova
- **AND** a resposta SHALL respeitar a empresa da sessão no servidor, a privacidade e a origem histórica dos dados; acesso anônimo ou de outra empresa MUST NOT expor a informação

#### Scenario: Abrir grupos ou planos
- **WHEN** o administrador abre Grupos ou Planos
- **THEN** vê a página existente, com cards, abas e drawers, conforme o protótipo revisado dessa superfície
- **AND** SHALL aplicar a família de F6-IN-06 e decisão 6.3: modalidades integradas ao corpo branco do grupo, sem fundos coloridos aninhados e com separadores discretos; planos com corpo branco compacto, sem faixa verde superior e Editar/Excluir no cabeçalho
- **AND** cabeçalhos SHALL ter altura natural e ações podem quebrar depois da identidade, preservando rótulos, IDs, nomes acessíveis, handlers e ordem de tabulação; não impor altura fixa comum entre famílias

#### Scenario: Abrir clientes, condutores ou vínculos
- **WHEN** o administrador abre Clientes, Condutores ou a aba de vínculos
- **THEN** vê a tabela, o filtro de condutor por cliente, os drawers e o painel de vínculos da página atual, sem página de detalhe de cliente

#### Scenario: Sincronizar título e breadcrumb com a aba de pessoas
- **WHEN** o administrador abre a página de pessoas ou troca a aba por clique, teclado ou navegação pela query suportada
- **THEN** o título principal h1 SHALL mostrar Clientes, Condutores ou Vínculos PF–PJ, conforme a aba ativa, com o mesmo rótulo final do breadcrumb
- **AND** a abertura sem query válida SHALL manter Clientes no título e no breadcrumb, seguindo a aba padrão; Vínculos PF–PJ permanece uma aba interna, sem novo destino na sidebar ou nova query

#### Scenario: Abrir preços e configurações
- **WHEN** o administrador abre Taxas e serviços, Seguros ou Combustíveis
- **THEN** vê a aba correspondente da página de preços, com a composição já existente dessa aba
- **AND** seguros e combustíveis SHALL aplicar a mesma família de cards de F6-IN-06 e decisão 6.3; seguros conservam cards de consulta e edição no formulário separado, sem botões artificiais
- **AND** combustíveis SHALL preservar resumo com preço no topo, histórico imutável e ação no rodapé, incluindo primeiro preço claro; taxas continuam em tabela e os contêineres de formulário/tabela não recebem identidade de entidade artificial
- **AND** a obrigação SHALL ser implementada nas tarefas 1.1/1.3, 5.1/5.3 e conferida em 6.4, nos comandos já previstos, sem considerar aprovação deste padrão como revisão integral das composições ou autorização de Apply

#### Scenario: Abrir locações, devoluções ou histórico
- **WHEN** o administrador abre Locações, Devoluções ou Histórico
- **THEN** vê a mesma lista de aluguéis, com o estado inicial correspondente, a consulta lateral e o diálogo de ocultação

#### Scenario: Compor os filtros de aluguéis com ações abaixo dos campos
- **WHEN** o administrador abre a lista de aluguéis
- **THEN** os controles “Incluir Ocultos”, “Limpar Filtros” e “Aplicar Filtros” SHALL ocupar a linha abaixo dos campos Estado, Veículo, Saída a partir de e Saída até, separados deles por uma borda superior, com checkbox à esquerda e ações à direita quando houver espaço
- **AND** “Incluir Ocultos” SHALL manter semântica de checkbox com aparência do botão secundário “Agrupar por grupo” de `veiculos-lista.html`, incluindo altura de 48 px, borda, raio, tipografia e indicação visual de marcação

#### Scenario: Operar filtros por teclado e em largura reduzida
- **WHEN** o administrador percorre os filtros por teclado ou usa largura reduzida
- **THEN** SHALL manter a ordem Estado, Veículo, Saída a partir de, Saída até, Incluir Ocultos, Limpar Filtros e Aplicar Filtros, com foco perceptível e estado marcado anunciado pelo checkbox nativo, acionável por Espaço
- **AND** em largura reduzida SHALL permitir quebra responsiva sem cortar campos, datas, rótulos ou ações e sem rolagem horizontal da página
- **AND** Aplicar Filtros SHALL conservar a semântica dos filtros existentes e a validação do período; Limpar Filtros SHALL conservar a limpeza existente, inclusive desmarcar Incluir Ocultos, sem alterar regras; ajuste aditivo de leitura por DT-33 MUST NOT modificar esses comportamentos
- **AND** a composição e os rótulos SHALL ser implementados na aplicação na etapa Apply, não apenas no protótipo

#### Scenario: Contratar, editar ou devolver
- **WHEN** o administrador abre nova locação, edição ou devolução
- **THEN** mantém o formulário contínuo e os estados já existentes, sem fluxo em três passos e sem reorganizar a devolução

#### Scenario: Voltar da devolução com o padrão do detalhe de veículo
- **WHEN** o administrador abre a devolução em qualquer estado
- **THEN** o link “Voltar para aluguéis” SHALL usar o mesmo estilo de botão secundário de `veiculo-detalhe.html`: fundo branco, borda, altura de 48 px, largura mínima de 248 px e seta decorativa oculta da árvore de acessibilidade
- **AND** SHALL ficar à direita do conjunto título/descrição, depois do breadcrumb, e abaixo desse conjunto em larguras inferiores a 768 px, mantendo foco visível, nome acessível e destino existente da lista de aluguéis

#### Scenario: Distribuir formulário e prévia da devolução
- **WHEN** o administrador preenche o retorno ou consulta a prévia em largura a partir de 1024 px
- **THEN** o formulário SHALL ocupar 52% e a prévia 48% do espaço útil das colunas, descontado o intervalo de 24 px, ampliando a prévia e reduzindo o formulário em relação à composição anterior, sem inverter sua predominância
- **AND** abaixo de 1024 px SHALL manter uma coluna, com formulário antes da prévia, sem rolagem horizontal da página nem perda de campos, estados ou ações
- **AND** a implementação SHALL preservar o fluxo contínuo, a caução separada, as confirmações e os cálculos existentes; o ajuste não reorganiza a devolução nem altera a consulta final

### Requirement: F6-IN-08 — Ícones Lucide e títulos completos
A aplicação SHALL substituir os ícones próprios por equivalentes Lucide, preservando traço, tamanho, alinhamento e cores dos protótipos. Todo título principal SHALL ter ícone decorativo à esquerda no verde `#B8CABD` de Clientes e Condutores. A obrigação SHALL ser implementada no Apply, não só nos protótipos, preservando layout, demais elementos e contratos acessíveis.

#### Scenario: Percorrer todas as páginas
- **WHEN** o administrador percorre login, registro, visão geral, lista e detalhe de veículo, grupos e planos, clientes e condutores, preços e serviços, aluguéis, nova locação, edição e devolução
- **THEN** cada título principal apresenta um ícone Lucide semanticamente equivalente à esquerda, no mesmo verde `#B8CABD`, com tamanho e alinhamento coerentes com o protótipo e sem deslocar os demais elementos

#### Scenario: Manter ícone durante mudanças de apresentação
- **WHEN** a página muda de aba, filtro, carregamento, vazio, erro, edição ou conclusão, inclusive nas apresentações de Devoluções e Histórico da lista de aluguéis
- **THEN** o título permanece acompanhado do ícone, mesmo quando seu texto muda, sem introduzir novas páginas, alterar fluxos ou perder o layout responsivo

#### Scenario: Preservar semântica e elementos não iconográficos
- **WHEN** o administrador usa navegação, ações ou lê um título com ícone
- **THEN** os ícones decorativos ficam ocultos da árvore de acessibilidade e fora da ordem de tabulação, sem duplicar ou remover nomes acessíveis, preservando textos e identificadores, e a ilustração do veículo e as fotos permanecem inalteradas

#### Scenario: Conferir cobertura antes do aceite
- **WHEN** a implementação do refinamento é conferida antes do aceite local
- **THEN** o inventário de páginas e estados registra a correspondência dos ícones Lucide e confirma que nenhum título principal ficou sem ícone, distinguindo evidência da aplicação de evidência obtida apenas nos protótipos

### Requirement: F6-IN-09 — Shell responsivo e interativo na aplicação
A aplicação SHALL implementar o shell interativo aprovado de `prototypes/visao-geral.html`, propagado aos HTMLs autenticados. Sidebar, Header, conta, Configurações e seus estados MUST ser compartilhados entre rotas, sem duplicar telas, adicionar dependências ou alterar contratos remotos. Preferências MUST ficar só em memória, sem storage, cookies ou API. HTML demonstrativo não substitui implementação.

#### Scenario: Expandir e recolher a sidebar desktop
- **WHEN** uma rota autenticada é aberta em largura a partir de 1280 px sem escolha manual anterior
- **THEN** a sidebar SHALL iniciar expandida, com largura de 280 px, marca, assinatura, rótulos e grupos Operação/Cadastros, acrescentando 40 px de respiro horizontal junto à marca em relação à composição anterior de 240 px
- **AND** entre 768 e 1279 px SHALL iniciar como trilho de 80 px; um único controle na própria Sidebar permite alternar entre 280 e 80 px em ambas as faixas, anunciando ação e estado com nome acessível, aria-controls e aria-expanded; o Header desktop MUST NOT oferecer controle de expansão/recolhimento nem reservar seu espaço
- **AND** a alternância MUST NOT alterar rota, filtros, campos preenchidos, abas ou dados; a escolha manual em memória prevalece sobre o padrão enquanto durar a sessão

#### Scenario: Localizar e operar o controle junto à marca
- **WHEN** o administrador usa a Sidebar desktop expandida ou recolhida
- **THEN** o controle SHALL ficar à direita da logo expandida e centralizado abaixo do símbolo `favicon-vertice.svg` recolhido, em bloco superior de 56 px expandido ou 84 px recolhido, fora da rolagem dos destinos e sem botão flutuante sobre a borda
- **AND** SHALL manter alvo de 44 × 44 px, raio de 8 px e chevron Lucide de 20 px/traço 1,75 px, apontando à esquerda para recolher e à direita para expandir; fundo transparente, borda discreta e ícone claro, sem competir com o destino lima
- **AND** expandido SHALL ter recuos de 4 px à direita e 6 px no topo do bloco; recolhido SHALL ficar a 40 px do topo desse bloco e centralizado horizontalmente, preservando o símbolo em caixa de 32 × 32 px no topo, com 8 px antes do controle
- **AND** SHALL mostrar tooltip “Recolher navegação” ou “Expandir navegação” por hover/foco, fora do recorte da navegação e dispensável por Escape, com nome acessível coerente; foco e estados visuais SHALL seguir F6-IN-10 sem recorte ou mudança de dimensões
- **AND** clique, Enter ou Espaço SHALL alternar mantendo o mesmo botão no DOM e o foco, aplicando a geometria própria de cada estado sem impor altura inicial invariável à navegação, temporizador, giro decorativo ou espera por animação

#### Scenario: Compor marca, grupos e sublinks com o ritmo aprovado
- **WHEN** uma rota autenticada usa sidebar expandida ou drawer mobile
- **THEN** SHALL mostrar a nova fonte `docs/referencias-visuais/figma-vertice/logo-vertice.svg` selecionada para o bloco 8, conforme hash no design, a 168 × 45 px, preservando bytes, proporção, cores, fundo incorporado e conteúdo, sem recorte nem duplicação textual de “Gestão de locadoras”; alternativa acessível identifica “Vértice — Gestão de locadoras”
- **AND** no produto o recurso SHALL ser distribuído localmente pelo frontend em `app/`, sem depender do caminho de documentação em runtime, nova biblioteca ou requisição externa; a marca é recurso de identidade, não ícone a substituir por Lucide
- **AND** padding da sidebar SHALL ser 20/12/16 px (superior/horizontal/inferior) expandida e 20/8/16 px recolhida; bloco da marca expandida usa padding esquerdo 16 px e reserva de 56 px à direita da marca para o controle
- **AND** a navegação SHALL usar margem superior de 36 px expandida, 16 px recolhida/mobile, padding de 4 px e gap de 4 px; itens de 44 px, padding horizontal de 12 px e ícones centrados em caixa de 20 × 20 px com gap de 14 px até o texto; trilho centraliza ícones sem padding horizontal
- **AND** títulos Operação/Cadastros SHALL usar margem horizontal de 12 px e inferior de 8 px, tracking .08em e margem superior de Cadastros de 20 px expandida/mobile; no trilho, separadores de 1 px com margens horizontais de 10 px, inferior de 8 px e superior de Cadastros de 16 px
- **AND** sublinks locais de Configurações SHALL usar recuo esquerdo de 22 px, borda esquerda de 1 px, padding esquerdo de 11 px e margem inferior de 4 px, com padding interno de link 8 × 12 px e alvo mínimo de 44 px; isso alinha o texto ao dos destinos principais; o flyout recolhido mantém seu próprio padding de 8 px
- **AND** no mobile SHALL manter padding da sidebar de 16 × 12 px, bloco da marca de 56 px com padding horizontal de 12 px e Fechar menu nos recuos de 6 px superior/4 px direito, sem alterar o drawer modal ou seus contratos de foco

#### Scenario: Acessar destinos no trilho recolhido
- **WHEN** a sidebar desktop está recolhida
- **THEN** SHALL manter ícones, indicação ativa e o símbolo isolado `favicon-vertice.svg` em 32 × 32 px, no lugar de “vé”, centralizado horizontalmente e sem deformação, ocultando visualmente rótulos e substituindo os títulos de grupo por separadores
- **AND** o símbolo SHALL ser distribuído localmente em `app/`, preservar os bytes da nova fonte de 34 × 34 do bloco 8 conforme hash no design, incluindo seu fundo incorporado, e alternativa acessível “Vértice — Gestão de locadoras”; a apresentação em 32 × 32 SHALL ser proporcional, sem texto visível, novo acionador ou item de tabulação
- **AND** cada controle SHALL conservar seu nome acessível e mostrar tooltip por hover ou foco, fora da área de recorte da navegação; Escape fecha o tooltip, que não recebe foco
- **AND** menus e tooltips SHALL permanecer acessíveis em telas baixas, com rolagem própria da navegação e sem esconder destinos

#### Scenario: Operar Configurações em todos os modos
- **WHEN** o administrador aciona Configurações por clique, Enter ou Espaço
- **THEN** SHALL abrir Seguros e Combustíveis em expansão local com rótulos na sidebar expandida/mobile, ou painel lateral ancorado no trilho recolhido; Configurações é botão de expansão, não página nova
- **AND** Seta para baixo permite abrir e focar Seguros; Escape fecha a expansão e restitui foco ao acionador; saída de foco ou clique externo fecha o painel
- **AND** Seguros e Combustíveis SHALL abrir `/precos-servicos?aba=seguros` e `?aba=combustiveis`; o contexto ativo acompanha a aba/query e identifica também o agrupamento Configurações, sem marcar dois destinos como aria-current
- **AND** a sidebar desktop expandida SHALL revelar o sublink ativo na região rolável sem roubar foco do conteúdo

#### Scenario: Operar drawer mobile
- **WHEN** a largura é inferior a 768 px e o administrador usa o acionador independente Abrir menu no Header, sem controle desktop de expansão/recolhimento visível
- **THEN** SHALL exibir drawer fixo à esquerda, de até 320 px e com faixa mínima de 40 px de backdrop visível, sem empurrar o conteúdo, com marca e botão Fechar menu
- **AND** o foco inicial SHALL ir para Fechar menu, Tab/Shift+Tab ficam contidos no drawer, o fundo fica inerte e sua rolagem bloqueada
- **AND** botão, backdrop, Escape e seleção de destino fecham o drawer, removem a inércia/bloqueio e restituem foco ao acionador quando ele continuar presente; os guards existentes de navegação continuam válidos
- **AND** com Configurações aberta, Escape fecha primeiro essa expansão e depois o drawer

#### Scenario: Identificar a conta no Header
- **WHEN** o shell é renderizado com sessão válida
- **THEN** o Header floresta SHALL ter altura de 75 px com sidebar desktop expandida, 56 px recolhida e 71 px no mobile, com dia/data imediatamente antes da conta, ambos à direita e separados por divisória vertical discreta; MUST NOT manter frase institucional, acento decorativo ou caixa de calendário
- **AND** o acionador da conta SHALL ter altura/alvo mínimo de 44 px, avatar circular lima de 28 px, username de 14 px truncado visualmente quando necessário e chevron de 14 px no desktop; Administrador fica no dropdown e na identificação acessível, sem segunda linha permanente no acionador
- **AND** as iniciais SHALL derivar do username real em memória, usando até duas iniciais dos segmentos ou os dois primeiros caracteres quando houver apenas um segmento; MUST NOT usar marina.locadora, ML, fotografia remota, upload ou novo endpoint no produto
- **AND** abaixo de 768 px, SHALL manter o acionador independente Abrir menu à esquerda e somente avatar no acionador da conta, conservando nome acessível e username/Administrador completos no dropdown; data e divisória permanecem legíveis antes da conta, sem recorte ou sobreposição
- **AND** o Header desktop MUST NOT oferecer acionador de expansão/recolhimento nem reservar seu espaço; a alternância 280/80 px permanece exclusivamente na Sidebar

#### Scenario: Preservar o Header compacto entre larguras e modos de navegação
- **WHEN** o administrador percorre rotas autenticadas, alterna a sidebar expandida/recolhida, muda a viewport ou rola o conteúdo
- **THEN** SHALL encontrar o Header de 75/56/71 px conforme o estado efetivo expandido/recolhido/mobile, inclusive após escolha manual, sem encolhimento durante a rolagem, com padding horizontal de 24 px no desktop e 12 px abaixo de 768 px, data/conta separados por divisória de 1 × 24 px e intervalos de 16 px reduzidos para 8 px no mobile
- **AND** no desktop expandido a borda inferior SHALL ficar exatamente 1 px acima da base do bloco superior da sidebar, ambos medidos desde o mesmo início do shell: 20 + 56 − 1 = 75 px; no recolhido MUST permanecer em 56 px, sem crescer para acompanhar marca e controle empilhados; no mobile 16 + 56 − 1 = 71 px define a altura, sem exigir continuidade horizontal com o drawer sobreposto
- **AND** dia/data SHALL permanecer em uma linha, com Manrope de 14 px acima de 767 px e 12 px no mobile; até 1100 px SHALL abreviar visualmente dia/mês, preservando a leitura acessível completa e o dia civil de São Paulo
- **AND** títulos, ícones de página, breadcrumbs, descrições e ações SHALL permanecer no conteúdo, sem duplicação na barra; a altura compacta MUST NOT reduzir alvos interativos abaixo de 44 × 44 px nem alterar foco, navegação, sessão ou logout
- **AND** conta, data e navegação SHALL continuar acessíveis com username longo e nas larguras intermediárias, inclusive com sidebar expandida manualmente, sem overflow horizontal da página ou perda de controles
- **AND** hover, pressionamento, foco e disclosure SHALL seguir F6-IN-10, sem animar a altura do Header nem condicionar informação ou interação ao término de uma transição; login/registro MUST NOT receber esse shell

#### Scenario: Operar dropdown e sair de verdade
- **WHEN** o administrador aciona a conta por clique, Enter ou Espaço
- **THEN** SHALL abrir dropdown branco com identificação e uma única ação Sair da conta, borda discreta, raio de 12 px, elevação contida e largura limitada à viewport
- **AND** Seta para baixo abre e foca Sair da conta; Escape fecha e restitui foco; clique externo ou saída de foco fecha; o controle anuncia aria-expanded e aria-controls, sem exigir semântica de menu ARIA para uma disclosure simples
- **AND** Sair da conta SHALL respeitar antes da chamada do serviço o gate de saída existente conforme F6-IN-02; quando permitido, SHALL executar o logout produtivo existente, descartar identidade/credenciais e preservar o aviso de revogação remota não confirmada; MUST NOT substituir logout por feedback demonstrativo, criar Meu perfil ou novas preferências

#### Scenario: Reagir a viewport e coordenar sobreposições
- **WHEN** a viewport cruza o breakpoint mobile ou um diálogo de edição/consulta da página é aberto
- **THEN** o shell SHALL fechar sobreposições incompatíveis, limpar backdrop, inércia e bloqueio de rolagem e manter foco em controle visível ou no diálogo que assumiu a interação
- **AND** dropdown e Configurações não ficam abertos simultaneamente; o drawer de navegação MUST NOT substituir, reestruturar ou sobrepor um drawer/diálogo de negócio
- **AND** mudanças de cenário, aba ou query SHALL preservar a seleção contextual, formulários, confirmações, busy/dirty gates e o fluxo de foco dos diálogos existentes
- **AND** ao cruzar 768 px com foco em controle que ficará oculto, SHALL restituir a continuidade ao acionador visível do modo de destino: abertura mobile no Header ou expansão/recolhimento desktop na Sidebar, preservando a preferência desktop em memória

#### Scenario: Verificar paridade e acessibilidade durante o Apply
- **WHEN** o shell é entregue na aplicação
- **THEN** as tarefas 2.1–2.3 e 2.6 SHALL implementar e verificar estes contratos nas rotas reais, com specs do shell e execuções dirigidas já previstas, sem nova suíte Playwright
- **AND** a aplicação SHALL preservar floresta `#173C35`, lima `#D6EA88`, papel `#F6F7F2`, Manrope, Lucide, foco perceptível e alvos mínimos de 44 px
- **AND** a inspeção de paridade das tarefas 4.x, 5.x e 6.4 SHALL conferir expansão/recolhimento, drawer, conta e Configurações em desktop, largura intermediária, mobile, telas baixas e username longo, sem overflow horizontal da página ou perda de controles
- **AND** as verificações existentes de 2.6 e a consolidação 6.4 SHALL conferir controle desktop exclusivamente na Sidebar, SVG de 168 × 45 px sem assinatura duplicada, chevrons/direção/traço, blocos 56/84/56 px, paddings, margens 36/16/16 px e ritmo de itens/grupos/sublinks, alvo, tooltip, foco persistente, acionador mobile independente e transição de foco entre breakpoints, sem criar nova suíte ou ampliar tarefas
- **AND** SHALL conferir Header de 75 px expandido (base 1 px acima do bloco superior), 56 px recolhido e 71 px mobile, inclusive expansão manual nas faixas intermediárias; preservar data antes da conta/divisória, versões extensa/abreviada com leitura acessível completa, avatar de 28 px, username em uma linha e Administrador no dropdown/identificação acessível; tarefas 1.1/1.3 e 2.1/2.2 implementam tokens e shell compartilhados, 3.5/4.x/5.x os reutilizam
- **AND** os feedbacks de aproximadamente 140–180 ms e deslocamentos estruturais de até 220 ms SHALL seguir F6-IN-10 e respeitar prefers-reduced-motion; testes e capturas dos protótipos MUST NOT ser apresentados como evidência de implementação, autenticação ou aceite da aplicação

### Requirement: F6-IN-10 — Estados visuais e movimento acessível
A aplicação SHALL implementar o refinamento transversal dos doze protótipos, incluindo autenticação e padrão de drawer, por primitivos compartilhados. MUST preservar identidade, conteúdo, campos, IDs, papéis, nomes acessíveis, ordem de tabulação, validação, foco e gates existentes. Movimento MUST ser uma melhoria progressiva de apresentação, nunca condição para executar uma ação ou obter informação.

#### Scenario: Reconhecer estados dos controles
- **WHEN** o administrador aponta, pressiona ou percorre por teclado botões, links, abas, campos e opções selecionáveis existentes
- **THEN** SHALL encontrar feedback consistente com a função e a hierarquia do controle, sem deslocamento do layout, alteração do alvo ou affordance clicável em cards somente de leitura
- **AND** foco SHALL ser imediato e perceptível em superfícies claras e floresta; seleção, erro e indisponibilidade conservam seus indicadores semânticos e textuais, sem depender apenas de cor ou hover
- **AND** controles desabilitados MUST NOT receber feedback que sugira ativação; campos somente leitura MUST continuar legíveis e distinguíveis de campos editáveis
- **AND** ajudas já associadas ao campo MUST permanecer associadas após erro e correção; tabelas com rolagem SHALL oferecer região nomeada acessível por teclado; nova tentativa explícita que substitui o controle focado SHALL devolver continuidade a um título persistente, sem roubar foco em recargas automáticas

#### Scenario: Alternar a sidebar sem perder contexto
- **WHEN** o administrador expande ou recolhe a sidebar desktop ou abre e fecha a navegação mobile
- **THEN** o movimento estrutural SHALL durar no máximo 220 ms com desaceleração natural, sem vazamento dos rótulos, sobreposição dos controles ou rolagem horizontal da página no estado final
- **AND** a mudança SHALL preservar dados preenchidos, aba, filtros, seleção contextual e os contratos de foco, inércia e breakpoints de F6-IN-09, inclusive sob alternâncias rápidas

#### Scenario: Abrir e fechar superfícies sobrepostas
- **WHEN** o administrador abre ou fecha drawer de cadastro, edição ou consulta, diálogo de ocultação, conta ou Configurações
- **THEN** SHALL receber entrada e saída discretas quando suportadas: deslocamento lateral para drawers e deslocamento curto com opacidade para disclosures e diálogo central, sem alterar o tipo da superfície
- **AND** feedbacks SHALL usar 140–180 ms; deslocamentos estruturais podem chegar a 220 ms, sem atrasos artificiais, rebotes, cascatas decorativas ou animações contínuas
- **AND** foco inicial, restituição, Escape, clique externo, backdrop, confirmações e busy/dirty gates MUST conservar o comportamento existente, sem esperar a animação terminar

#### Scenario: Interromper uma transição
- **WHEN** o administrador repete uma alternância, muda a viewport ou outro diálogo assume a interação durante uma transição
- **THEN** o estado funcional mais recente SHALL prevalecer sem temporizador de fechamento, ação duplicada, foco preso, backdrop órfão, conteúdo inerte residual ou sobreposição incompatível
- **AND** sem suporte a transições discretas, abertura e fechamento SHALL continuar imediatos e operáveis, sem depender de evento de fim da animação

#### Scenario: Preservar seletores nativos
- **WHEN** o administrador usa selects ou campos de data e hora por mouse, toque ou teclado
- **THEN** SHALL manter os controles nativos e seus comportamentos de seleção, validação e acessibilidade, com estados visuais consistentes na superfície do campo
- **AND** painéis de opções e calendário controlados pelo navegador ou sistema operacional MUST NOT ser substituídos apenas para obter animação; sua abertura e fechamento nativos são um fallback válido, sem promessa de aparência ou movimento idênticos entre plataformas

#### Scenario: Preferir menos movimento
- **WHEN** prefers-reduced-motion está ativo, inclusive durante a interação
- **THEN** SHALL remover deslocamentos e animações não essenciais, inclusive da grade da sidebar e das sobreposições, sem remover feedback estático, foco, mensagens ou controles
- **AND** a conferência no Apply SHALL usar os specs afetados e a inspeção de paridade já previstos, sem nova suíte visual ou Playwright; a validação dos HTMLs permanece evidência exclusiva de protótipo
