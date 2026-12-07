# interface/identidade-navegacao Specification

## Purpose

Define a identidade Vértice e a navegação administrativa consistente entre autenticação e módulos, preservando acessibilidade e jornadas existentes.

## Requirements

### Requirement: F6-IN-01 — Identidade visual comum
A interface SHALL apresentar Vértice — Gestão de locadoras, em português, com marca, hierarquia tipográfica e cores coerentes com a referência final do redesign e suas adaptações aprovadas, sem renomear contratos técnicos.

#### Scenario: Acessar rotas com a mesma identidade
- **WHEN** a pessoa percorre home, autenticação e rotas autenticadas
- **THEN** encontra a marca Vértice, DM Sans na interface e Instrument Serif nos destaques editoriais, sem alteração de regras de negócio

#### Scenario: Reconhecer a identidade na aba do navegador
- **WHEN** a aplicação é aberta na home, autenticação ou rota autenticada
- **THEN** o documento tem título Vértice e favicon local de 96 × 96 px da referência final do redesign, sem scripts, dependência externa ou referência à documentação em runtime

### Requirement: F6-IN-02 — Shell administrativo
Toda rota autenticada SHALL usar o mesmo shell Vértice com sidebar e contexto de navegação no header global, fixo durante a rolagem. A conta SHALL apresentar iniciais, username e ação Sair da conta; Administrador fica no dropdown e na identificação acessível. A data SHALL refletir o dia atual em America/Sao_Paulo sem consulta remota. A identidade MUST permanecer apenas em memória e ser descartada com a sessão.

#### Scenario: Identificar a sessão sem criar perfil
- **WHEN** o administrador entra e abre uma rota autenticada
- **THEN** o header apresenta iniciais derivadas do username real e o username em uma linha quando houver espaço; em viewport estreita pode mostrar só o avatar, mantendo nome e papel completos na identificação acessível e no dropdown também nessa situação
- **AND** descarta o username no ciclo de vida das credenciais, sem storage, cookies, novo perfil ou papel remoto

#### Scenario: Ver o dia atual sem consultar a API
- **WHEN** o administrador abre uma rota autenticada
- **THEN** a data reflete o dia civil de São Paulo, sem usar a data do quadro nem o fuso do dispositivo
- **AND** a leitura acessível conserva dia e data completos sem anúncio duplicado; em espaço reduzido, a composição abrevia ou reapresenta a data sem torná-la indisponível ao usuário

#### Scenario: Permanecer na tela durante a virada do dia
- **WHEN** a aba permanece na mesma rota ao mudar o dia civil de São Paulo ou volta a receber foco/visibilidade depois de suspensa
- **THEN** o header atualiza a data sem exigir navegação, recarga ou consulta remota e sem remontar o conteúdo ou deslocar o foco

#### Scenario: Encerrar acesso
- **WHEN** o administrador aciona Sair da conta sem gate existente de saída ativo
- **THEN** ocorre o logout existente, identidade e credenciais locais são descartadas e eventual revogação remota não confirmada mantém o aviso real

#### Scenario: Preservar operação protegida antes do logout
- **WHEN** o administrador tenta sair durante envio, confirmação ou resultado incerto que já bloqueie a saída
- **THEN** o logout é impedido antes do serviço, revogação, limpeza ou navegação, com aviso acessível e preservação de dados e intenção pendente
- **AND** após liberar o gate, exige nova ação explícita, sem novo bloqueio genérico ou confirmação de descarte e sem impedir expiração, revogação externa ou reautenticação existentes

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
Login e registro SHALL adotar a composição de acesso do redesign e manter campos, mensagens, validações e limites reais. Registro MUST exigir somente usuário, e-mail e senha e conduzir ao login após criação, sem iniciar sessão.

#### Scenario: Credencial inválida ou limite
- **WHEN** login ou registro recebem erro de credencial, campo ou limite
- **THEN** mostram a mensagem real, com resumo focável e associação textual aos campos pertinentes, sem erro demonstrativo ou nova exigência

#### Scenario: Aplicar a logo fornecida no painel de acesso
- **WHEN** login ou registro são apresentados a partir de 768 px
- **THEN** a coluna editorial exibe a marca do redesign, com proporção e nome acessível, ao lado da coluna do formulário
- **WHEN** a largura é inferior a 768 px
- **THEN** o formulário ocupa a coluna única, sem painel editorial, preservando a identidade no acesso, campos, rótulos e ações operáveis

### Requirement: F6-IN-05 — Preservar contratos de interação
A pele MUST preservar id, papel, nome acessível e ordem de tabulação dos controles já cobertos por teste, salvo mudança explicitamente necessária da navegação e os rótulos dos filtros de aluguéis definidos em F6-IN-07 (“Incluir Ocultos”, “Limpar Filtros” e “Aplicar Filtros”). Drawers e diálogos MUST conservar contenção e restituição de foco, fechamento e proteção de dados pendentes.

#### Scenario: Operar editor existente
- **WHEN** o administrador abre, preenche e fecha um drawer ou diálogo de cadastro
- **THEN** mantém os campos e o comportamento atuais, com rótulos persistentes, foco visível e erros identificáveis sem depender de cor

### Requirement: F6-IN-06 — Reutilizar primitivos nos demais módulos
Grupos, planos, pessoas, vínculos, preços, contratação e devolução SHALL usar shell e primitivos comuns sem mudar fluxos ou campos. Condutores SHALL expor o filtro `clienteId` já suportado. Aluguéis SHALL preservar estado, veículo, intervalo de saída e incluir ocultos.

#### Scenario: Usar cabeçalho sem linha de apoio redundante
- **WHEN** o administrador abre rota autenticada ou alterna aba, consulta ou estado
- **THEN** o contexto fica no breadcrumb único do header global, sem duplicata no conteúdo; o conteúdo conserva título, descrição, ações, status e avisos funcionais, sem ícone antes do título
- **AND** ações de cabeçalho continuam depois do título/descrição, à direita quando houver espaço ou empilhadas à esquerda abaixo de 768 px, incluindo Voltar para aluguéis na contratação; textos e ações podem quebrar, sem altura fixa de cabeçalho de conteúdo

#### Scenario: Separar o cabeçalho do conteúdo sem expandir seus intervalos internos
- **WHEN** página ou estado é exibido
- **THEN** há separação regular entre a descrição/ações do seu cabeçalho e o primeiro campo, aba, card, carregamento ou aviso; ausência de elemento não soma espaço e a área de aviso de acesso não duplica o afastamento

#### Scenario: Manter ações de taxas lado a lado no mobile
- **WHEN** o administrador consulta a tabela de taxas e serviços
- **THEN** Editar e Excluir permanecem na mesma linha, nessa ordem, com alvos mínimos de 44 px, usando a rolagem local da tabela quando necessária

#### Scenario: Filtrar condutores
- **WHEN** o administrador escolhe cliente na aba de condutores
- **THEN** recebe a lista paginada filtrada pelo cliente, sem busca textual ou filtro por tipo introduzido pelo redesign

#### Scenario: Usar o mesmo container de abas em todas as superfícies
- **WHEN** abre pessoas/vínculos, grupos/planos ou preços/serviços
- **THEN** encontra um padrão compartilhado de abas, com seleção perceptível sem depender de cor, rótulos legíveis e rolagem horizontal local quando necessária, sem cortar o foco

#### Scenario: Alternar abas por clique e teclado sem perder contexto
- **WHEN** seleciona aba por clique, Setas esquerda/direita, Home ou End
- **THEN** uma aba e seu painel permanecem ativos, com `aria-selected`, `aria-controls` e `aria-labelledby` coerentes; apenas a aba selecionada entra na sequência de Tab
- **AND** as setas focam e selecionam com retorno circular; Home/End selecionam a primeira/última aba; título, breadcrumb, estado ativo e queries já suportadas acompanham a seleção
- **AND** não há nova query para Vínculos PF–PJ, descarte de dados pendentes, mudança de gates ou perda de estados reais

#### Scenario: Contratar e devolver com a nova pele
- **WHEN** percorre contratação ou devolução
- **THEN** encontra formulário contínuo, campos, gates, estimativa e caução separadas e confirmações existentes

#### Scenario: Reconhecer a mesma família de cards de cadastro e configuração
- **WHEN** consulta cards de grupos, planos, seguros ou combustíveis
- **THEN** vê mesma anatomia de superfícies, hierarquia de títulos/preços e distinção textual de estados, com tipografia e cores semânticas do tema atual, sem decoração por categoria

#### Scenario: Operar ações recorrentes sem tornar o card clicável
- **WHEN** aponta, pressiona ou foca uma ação de card
- **THEN** Editar/Configurar têm estilo secundário, Excluir tem tratamento destrutivo e só os controles dão feedback de ação, com foco estável e alvo mínimo de 44 px, inclusive no tema claro

#### Scenario: Distinguir ausência de configuração e preço zero
- **WHEN** plano, seguro ou combustível está configurado, ausente ou com zero explícito
- **THEN** a ausência é informada por texto e não é confundida com valor zero; unidades, precisão e condições permanecem legíveis
- **AND** modalidades internas de grupo conservam texto de ausência sem badge redundante

#### Scenario: Reconhecer Editar e Excluir em qualquer superfície
- **WHEN** encontra ação existente de Editar ou Excluir em card, tabela ou drawer
- **THEN** reconhece o padrão comum, com rótulos específicos, ícones decorativos, alvos adequados, ordem, permissões e confirmações preservados, sem receber ação nova

#### Scenario: Interagir com as ações padronizadas sem contornar bloqueios
- **WHEN** aponta, pressiona ou foca Editar/Excluir, inclusive em tabela rolável e no mobile
- **THEN** encontra feedback contrastante com foco imediato, sem deslocamento ou recorte; controles bloqueados conservam comportamento desabilitado e ausência de feedback de ativação

### Requirement: F6-IN-07 — Fidelidade ao protótipo da superfície
O redesign SHALL reproduzir a referência visual final do Figma Make com a máxima fidelidade possível em claro e escuro e estender sua linguagem visual às demais superfícies. A composição funcional, os textos funcionais, os comportamentos, os dados, as validações e os contratos reais MUST permanecer conforme as decisões aprovadas.

#### Scenario: Usar os HTMLs aprovados como referência definitiva
- **WHEN** uma superfície redesenhada é implementada ou comparada
- **THEN** a revisão usa os HTMLs da change de redesign, derivados do ZIP final e dos fluxos existentes; os HTMLs F6 são referência histórica de apresentação e não sobrepõem o redesign
- **AND** o produto nunca recebe seletores de demonstração, fixtures, ações fictícias ou limitações de cobertura do ZIP

#### Scenario: Verificar paridade visual antes do aceite
- **WHEN** os HTMLs são submetidos à revisão ou a interface Angular é verificada para aceite
- **THEN** a comparação lado a lado em viewports equivalentes e nos dois temas verifica composição, geometria, tipografia, cores semânticas, ativos, estados e responsividade contra o ZIP final nas superfícies cobertas e contra os HTMLs aprovados na implementação
- **AND** nas superfícies sem quadro direto, verifica o reaproveitamento visual dos mesmos componentes, hierarquia e escala espacial, incluindo cores distintas para superfície, texto secundário, seleção, estado e ação destrutiva; divergências são corrigidas ou justificadas por decisão aprovada

#### Scenario: Obter informação real que não consta na resposta atual
- **WHEN** a referência exibe um exemplo sem equivalente nos dados ou contratos existentes
- **THEN** a apresentação usa apenas informação real já disponível e o caso é tratado como divergência da referência, sem inventar dado ou expandir a API no redesign

#### Scenario: Abrir grupos ou planos
- **WHEN** escolhe Grupos ou Planos
- **THEN** abre a página e aba existentes, com a hierarquia visual nova; a edição de plano abre o diálogo existente, não um formulário inline no card

#### Scenario: Abrir clientes, condutores ou vínculos
- **WHEN** abre Clientes, Condutores ou Vínculos PF–PJ
- **THEN** mantém as listas, o filtro de condutor por cliente, os drawers e o painel de vínculos nas abas atuais, sem página de detalhe de cliente

#### Scenario: Sincronizar título e breadcrumb com a aba de pessoas
- **WHEN** abre Pessoas ou muda de aba por query, clique ou teclado
- **THEN** título do conteúdo e destino do breadcrumb global identificam a aba atual, com Clientes como padrão; Vínculos PF–PJ permanece interna, sem item novo na sidebar ou query nova

#### Scenario: Abrir preços e configurações
- **WHEN** abre Taxas e serviços, Seguros ou Combustíveis
- **THEN** encontra tabela de taxas, cartões e formulário separado de seguros, resumo e histórico imutável de combustível com suas ações existentes, todos com primitivos comuns

#### Scenario: Abrir locações, devoluções ou histórico
- **WHEN** escolhe Locações, Devoluções ou Histórico
- **THEN** abre a mesma lista existente, no estado correspondente, com consulta lateral e diálogo de ocultação preservados

#### Scenario: Compor os filtros de aluguéis com ações abaixo dos campos
- **WHEN** abre a lista de aluguéis
- **THEN** Estado, Veículo, Saída a partir de e Saída até ficam antes de Incluir Ocultos, Limpar Filtros e Aplicar Filtros, preservando a composição de duas linhas quando houver espaço e a semântica de checkbox

#### Scenario: Operar filtros por teclado e em largura reduzida
- **WHEN** percorre os filtros por teclado ou em viewport reduzida
- **THEN** segue a mesma ordem, com checkbox nativo operável por Espaço, quebra responsiva e sem rolagem global; aplicar e limpar preservam validação e limpeza do período, inclusive desmarcar Incluir Ocultos

#### Scenario: Contratar, editar ou devolver
- **WHEN** abre nova locação, edição ou devolução
- **THEN** mantém o formulário contínuo, passos funcionais e estados atuais, sem nova sequência ou reorganização do fluxo

#### Scenario: Voltar da devolução com o padrão do detalhe de veículo
- **WHEN** abre a devolução em qualquer estado
- **THEN** Voltar para aluguéis conserva nome, destino e estilo secundário compartilhado; fica à direita do título/descrição e abaixo desse conjunto no mobile, com foco visível

#### Scenario: Distribuir formulário e prévia da devolução
- **WHEN** preenche a devolução ou consulta prévia
- **THEN** preserva 52/48 do espaço útil com intervalo de 24 px a partir de 1024 px e uma coluna abaixo, com formulário antes da prévia, mantendo confirmações, caução e cálculos

#### Scenario: Consultar o veículo sem trocar a superfície
- **WHEN** aciona Visualizar na lista de veículos
- **THEN** abre `/veiculos/:id` em consulta somente leitura, com estado da foto privada; criar/editar e atualizar foto mantêm suas superfícies e contratos

#### Scenario: Ler indicadores e estimativas operacionais
- **WHEN** abre `/painel`
- **THEN** vê os estados reais da Visão geral definidos em `interface/visao-geral`, incluindo carga, erro recuperável, zero e vazio; contagens usam as consultas existentes, atraso é apurado por instante, e estimativa não vira cobrança final

### Requirement: F6-IN-08 — Ícones Lucide e títulos completos
A interface SHALL preservar os ícones das ações e os títulos completos, com cor semântica e hierarquia do redesign. Os títulos das páginas MUST seguir a referência sem ícone anterior; a marca não é substituída por ícone de operação.

#### Scenario: Percorrer todas as páginas
- **WHEN** o administrador percorre acesso, visão geral, frota, grupos/planos, pessoas, preços e fluxos de locações
- **THEN** os títulos aparecem sem ícone anterior e os ícones das ações permanecem com tamanho, cor e alinhamento coerentes, sem deslocar ou recortar o texto

#### Scenario: Manter ícone durante mudanças de apresentação
- **WHEN** muda a aba, filtro ou estado da página
- **THEN** os ícones das ações mantêm sua função visual, sem nova página ou fluxo e sem perda do layout responsivo

#### Scenario: Preservar semântica e elementos não iconográficos
- **WHEN** navega por teclado ou usa tecnologia assistiva
- **THEN** ícones decorativos ficam fora da árvore acessível e da tabulação, sem alterar nomes acessíveis; ilustração de veículo e fotos mantêm sua função

#### Scenario: Conferir cobertura antes do aceite
- **WHEN** é feita a inspeção de paridade
- **THEN** registra-se a cobertura de títulos e controles nas páginas reais, distinguindo-a da inspeção de protótipos

### Requirement: F6-IN-09 — Shell responsivo e interativo na aplicação
O shell SHALL compartilhar sidebar, header, conta e Configurações nas rotas protegidas, com a composição do redesign, preferências em memória e contratos de interação existentes. O breadcrumb SHALL aparecer apenas na barra global da operação, com o destino atual identificável também no mobile.

#### Scenario: Expandir e recolher a sidebar desktop
- **WHEN** abre rota autenticada a partir de 768 px
- **THEN** a sidebar usa trilho de 80 px até 1279 px e inicia expandida com 280 px a partir de 1280 px, salvo escolha anterior na sessão, mantendo filtros, formulários, abas e dados ao alternar

#### Scenario: Localizar e operar o controle junto à marca
- **WHEN** usa a sidebar expandida ou recolhida no desktop
- **THEN** encontra um único acionador no header ao lado do contexto, com alvo de 44 px ou maior, nome de Expandir/Recolher, tooltip dispensável por Escape e `aria-expanded`/`aria-controls` coerentes; clique, Enter e Espaço conservam foco no mesmo botão
- **AND** a aparência em repouso e em interação segue o botão de menu de três linhas do ZIP final

#### Scenario: Compor marca, grupos e sublinks com o ritmo aprovado
- **WHEN** a sidebar expandida ou o drawer é exibido
- **THEN** marca, seções Operação/Cadastros e Configurações seguem a hierarquia e proporções do redesign, com grupos legíveis, itens com área de toque adequada e navegação rolável em telas baixas

#### Scenario: Acessar destinos no trilho recolhido
- **WHEN** recolhe a sidebar no desktop
- **THEN** preserva símbolo da marca, ícones, ordem, destinos e indicação ativa; nomes acessíveis e tooltips por hover/foco permanecem disponíveis sem recorte, dispensáveis por Escape

#### Scenario: Operar Configurações em todos os modos
- **WHEN** aciona Configurações por clique, Enter, Espaço ou Seta para baixo
- **THEN** Seguros e Combustíveis aparecem em expansão local no modo expandido/mobile e painel ancorado no trilho, sem nova página; Seta para baixo foca Seguros, Escape fecha e restitui foco, e clique externo ou saída de foco fecha o painel
- **AND** links levam a `/precos-servicos?aba=seguros` e `?aba=combustiveis`, com a seleção indicada uma vez e revelada na navegação rolável sem roubar foco

#### Scenario: Operar drawer mobile
- **WHEN** abre o menu em largura inferior a 768 px
- **THEN** a navegação abre sobreposta à esquerda com largura `min(280px, 90vw)` e conteúdo de fundo inerte, sem deslocar a página; foco inicial em Fechar menu, Tab/Shift+Tab contidos e rolagem de fundo bloqueada
- **AND** fechamento por botão, backdrop, Escape ou seleção restaura o fundo e restitui o foco ao acionador quando presente; Escape fecha primeiro Configurações aberta; os guards de navegação continuam ativos

#### Scenario: Identificar a conta no Header
- **WHEN** o shell é renderizado com sessão válida
- **THEN** o header mostra data de São Paulo, alternador de tema e conta com iniciais do usuário real; nome comprido pode truncar visualmente, preservando acesso ao nome completo e ao rótulo Administrador no dropdown e na identificação acessível
- **AND** a conta usa a composição do ZIP final: acionador transparente de 44 px, avatar circular de 36 px com superfície e borda de acento, nome em 16/24 px e chevron discreto no desktop
- **AND** em largura estreita a conta pode usar somente avatar sem perder o acionador de menu, o destino atual, a data ou a capacidade de mudar tema

#### Scenario: Preservar o Header compacto entre larguras e modos de navegação
- **WHEN** muda rota, largura, modo da sidebar ou posição de rolagem
- **THEN** o header mantém altura nominal de 80 px conforme a referência; com largura útil insuficiente ou sob zoom pode redistribuir o conteúdo sem recorte, perda de ação, rolagem horizontal ou foco coberto
- **AND** não duplica título, descrição ou ações da página; login/registro não recebem o shell

#### Scenario: Operar dropdown e sair de verdade
- **WHEN** aciona a conta por clique, Enter, Espaço ou Seta para baixo
- **THEN** abre dropdown com identificação e somente Sair da conta; Seta para baixo foca Sair, Escape fecha e restitui foco, clique externo ou saída de foco fecha, e estado é anunciado com `aria-expanded`/`aria-controls`
- **AND** Sair segue o gate, o serviço e os avisos de F6-IN-02

#### Scenario: Reagir a viewport e coordenar sobreposições
- **WHEN** cruza 768 px ou abre diálogo de negócio
- **THEN** fecha sobreposições incompatíveis, limpa backdrop, inércia e bloqueio de rolagem, sem perda de filtros, campos ou transação pendente
- **AND** conta e Configurações não abrem simultaneamente; se o acionador anterior ficar oculto, o foco continua no acionador visível do novo modo ou no diálogo que assumiu a interação; a preferência desktop segue em memória

#### Scenario: Verificar paridade e acessibilidade durante o Apply
- **WHEN** o shell é validado na aplicação
- **THEN** as evidências cobrem desktop expandido, trilho, drawer mobile, telas baixas, nome longo e transição de breakpoint nos dois temas, preservando destinos, nomes, foco, alvos e estados

### Requirement: F6-IN-10 — Estados visuais e movimento acessível
A aplicação SHALL compartilhar estados visuais e movimento progressivo em ambos os temas. MUST manter campos, IDs, papéis, nomes acessíveis, validação, ordem de navegação e gates; conteúdo, ação e foco MUST NOT depender de suporte a animação ou do fim de uma transição.

#### Scenario: Reconhecer estados dos controles
- **WHEN** aponta, pressiona ou foca controles, inclusive com seletor nativo ou somente leitura
- **THEN** recebe feedback legível e estável, sem cor ou hover como única indicação; rótulos e ajudas continuam associados, desabilitados não sugerem ativação e tabelas com rolagem têm região nomeada acessível por teclado
- **AND** ações explícitas que substituem o controle focado, como nova tentativa, devolvem continuidade a elemento persistente, sem roubar foco em recarga automática

#### Scenario: Alternar a sidebar sem perder contexto
- **WHEN** expande/recolhe a navegação ou abre/fecha o drawer mobile
- **THEN** o movimento estrutural é discreto e dura até 220 ms, sem sobreposição ou rolagem global no estado final e preservando foco, dados, seleção e filtros

#### Scenario: Abrir e fechar superfícies sobrepostas
- **WHEN** abre ou fecha drawer, diálogo, conta ou Configurações
- **THEN** movimento é curto e progressivo, com foco e Escape imediatos, restituição, backdrop e gates funcionais sem espera; animação decorativa nunca esconde um controle utilizável

#### Scenario: Interromper uma transição
- **WHEN** repete alternância, muda viewport ou outro diálogo assume a interação
- **THEN** prevalece o estado funcional mais recente, sem foco preso, ação duplicada, backdrop órfão ou conteúdo inerte residual; sem suporte visual, a interação continua operável

#### Scenario: Preservar seletores nativos
- **WHEN** usa selects e campos de data/hora por mouse, toque ou teclado
- **THEN** mantém controles nativos, com seleção, validação e foco existentes; a aparência do popup do sistema pode variar

#### Scenario: Preferir menos movimento
- **WHEN** `prefers-reduced-motion: reduce` está ativo ou muda durante o uso
- **THEN** deslocamentos, animações não essenciais e rolagem suave são removidos; foco, mensagens, feedback estático e ações continuam imediatos

### Requirement: Tema compartilhado com alternador somente por ícone
A home, o acesso e o shell administrativo SHALL compartilhar temas escuro e claro, iniciando em escuro, com paleta clara própria. Cada superfície MUST oferecer alternador somente por ícone com alvo mínimo de 44 × 44 px e nome acessível da ação. A escolha SHALL durar na mesma SPA, apenas em memória.

#### Scenario: Alternar sem perder o que está em uso
- **WHEN** muda o tema por toque, clique, Enter ou Espaço
- **THEN** a paleta, o estado indicado e o nome acessível da ação mudam imediatamente, sem perder foco, campos, abas, filtros ou sessão, e o tema acompanha navegações na aba até recarga
- **AND** tooltip por hover ou foco é dispensável por Escape quando apresentado e não fica recortado

#### Scenario: Mover o ponteiro para a dica
- **WHEN** a pessoa move o ponteiro do acionador para uma dica do tema ou da navegação, inclusive pelo intervalo visual entre ambos
- **THEN** a dica permanece visível e pode ser percorrida pelo ponteiro; continua dispensável por Escape e desaparece ao sair do conjunto sem foco no acionador

### Requirement: Contraste e reflow nos dois temas
As superfícies redesenhadas SHALL preservar leitura, foco e operação nos dois temas e no fallback opaco. Textos MUST atingir 4,5:1 (3:1 para texto grande) e limites/indicadores necessários de controles e foco, 3:1. Âmbitos: RNF-04, CA-11/13 e DT-41.

#### Scenario: Ler e operar em viewport estreita ou com zoom
- **WHEN** usa 320 px CSS, tamanhos intermediários/desktop ou zoom de 200%
- **THEN** conteúdo, CTAs, campos, mensagens, foco e alvos continuam visíveis e operáveis sem rolagem horizontal da página; tabelas e abas que exigem largura rolam localmente, com foco visível e acesso por teclado

#### Scenario: Usar componentes sobre vidro e na ausência de desfoque
- **WHEN** alterna tema, percorre estados de controle ou usa navegador sem `backdrop-filter`
- **THEN** indicadores guardam contraste, foco não é encoberto por header ou overlay, e as superfícies com fallback opaco conservam leitura e operação sem depender de cor
