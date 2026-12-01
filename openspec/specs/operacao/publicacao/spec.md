# operacao/publicacao Specification

## Purpose

Publicar e operar a aplicação na superfície gratuita aprovada sem expor credenciais, misturar privilégios de execução e manutenção ou declarar homologação a partir apenas do deploy.

## Requirements

### Requirement: F7-PU-01 — Respeitar destino e gate da oferta
A publicação MUST usar API Windows `win-x64`, SPA em hospedagem estática gratuita e chamada HTTPS direta. A oferta Free F1 pretendida MUST ser confirmada com runtime, arquitetura e cotas antes de criar recursos. Incompatibilidade MUST interromper a publicação, sem migração automática para Linux ou plano pago.

#### Scenario: Oferta incompatível
- **WHEN** a oferta da assinatura não suporta o destino e as garantias aprovadas da aplicação
- **THEN** a publicação para com o motivo registrado, sem criar substituto pago nem anunciar aplicação publicada

#### Scenario: Arquitetura efetiva
- **WHEN** o pacote é qualificado para o serviço gratuito Windows
- **THEN** a evidência identifica SKU, runtime e processo efetivamente x64, sem considerar o nome do pacote prova suficiente

### Requirement: F7-PU-02 — Separar manutenção de execução SQL
A API MUST usar usuário SQL contido com credencial exclusiva, separado do principal de migrations e sem DDL. Migrations MUST ocorrer fora da inicialização de produção. Runtime MUST ter apenas permissões necessárias, inclusive visibilidade de metadados exigida para proteger referências de fotos; metadados incompletos MUST NOT autorizar exclusão.

#### Scenario: API tenta alterar estrutura
- **WHEN** o principal de runtime tenta executar DDL no banco publicado
- **THEN** o banco recusa a operação e as operações de negócio autorizadas continuam sujeitas a permissões mínimas verificadas

#### Scenario: Reinicialização de produção
- **WHEN** a API publicada reinicia
- **THEN** ela não inicia migration automática nem exige credencial administrativa

#### Scenario: Proteger referências com principal restrito
- **WHEN** a recuperação de fotos verifica referências históricas usando o usuário runtime
- **THEN** ela acessa os metadados necessários com permissão verificada; ausência de visibilidade bloqueia a exclusão, sem presumir ausência de referências nem ampliar privilégios automaticamente

### Requirement: F7-PU-03 — Preservar limites gratuitos do banco
O banco publicado MUST usar a oferta gratuita confirmada, `useFreeLimit=true` e `freeLimitExhaustionBehavior=AutoPause`, nunca `BillOverUsage`. Suspensão MUST ser tratada sem manter artificialmente o serviço acordado e sem aceitar operação protegida apenas pela assinatura do token.

#### Scenario: Banco suspenso ou inacessível
- **WHEN** o banco não está disponível para validar uma sessão ou confirmar comando
- **THEN** a operação falha fechada, a interface não anuncia sucesso não confirmado e nenhuma rotina contínua é criada para evitar a suspensão

### Requirement: F7-PU-04 — Manter segredos fora dos artefatos
Pacotes, bundles públicos, logs e repositório MUST NOT conter credenciais SQL, R2, tokens ou chaves de assinatura. Configuração privada MUST permanecer no servidor; configuração pública da API MUST indicar somente o destino HTTPS autorizado, sem segredos e sem endereço local em produção.

#### Scenario: Inspecionar pacote
- **WHEN** um artefato é preparado para publicação
- **THEN** a verificação recusa presença de segredo ou configuração privada de desenvolvimento e registra somente metadados não sensíveis

### Requirement: F7-PU-05 — Preservar chamadas entre origens
A SPA publicada MUST chamar diretamente a API HTTPS configurada, preservando autenticação só em memória e autorização no servidor. CORS MUST permitir somente a origem aprovada e os métodos/cabeçalhos necessários, sem cookies, curinga de preview, BFF ou proxy pago.

#### Scenario: Preflight e cabeçalhos de negócio
- **WHEN** a origem aprovada envia chamada com bearer, ETag ou chave idempotente
- **THEN** o navegador permite a chamada e lê a versão exposta; a API continua validando sessão e empresa independentemente do CORS

#### Scenario: Origem indevida
- **WHEN** um navegador de origem não aprovada tenta chamar a API
- **THEN** não recebe permissão CORS e nenhum token é enviado pela SPA a destino arbitrário

#### Scenario: Rota direta da SPA
- **WHEN** uma rota interna publicada é aberta ou recarregada diretamente
- **THEN** a SPA é carregada pelo fallback, sem converter caminho de API ou arquivo ausente em resposta de sucesso HTML da aplicação

### Requirement: F7-PU-06 — Preservar privacidade e ciclo das fotos
A publicação MUST preservar F5-FT-01–10 com F5-FT-02/08 revisados neste delta e acesso exclusivo pela API autenticada da empresa, sem URL pública/assinada ou redirecionamento ao R2. O encerramento reduzido do TCC MUST usar a prova publicada JPEG/PNG de 5.6 e distinguir ensaios locais de provas R2. A dispensa de ensaios adicionais MUST NOT ser apresentada como homologação integral nem alterar privacidade, limites ou retenção.

#### Scenario: Validar o processador na aplicação publicada
- **WHEN** a API foi publicada e o smoke autorizado de fotos é executado com dados sintéticos próprios
- **THEN** o smoke 5.6 registra upload e leitura autorizada de JPEG/PNG saneados, versão e ambiente; o encerramento reduzido reutiliza essa evidência sem declarar aprovados os negativos/limites publicados e o expurgo real R2 dispensados em 01/12/2026, nem exigir qualificação Windows separada ou ensaio destrutivo

#### Scenario: Dispensar ensaios adicionais sem alterar retenção
- **WHEN** a solicitante aprova o encerramento reduzido para TCC sem novos ensaios de fotos
- **THEN** o registro identifica os negativos de formato/MIME e limites publicados e a recuperação/retenção/expurgo reais R2 como não executados e dispensados desta change; mantém provas locais separadas, os 30 dias mínimos, proteção de ativos/histórico e os cinco objetos antigos, sem afirmar homologação integral

#### Scenario: Distinguir preparação de compatibilidade comprovada
- **WHEN** há somente inspeção de pacote, testes Linux ou health aprovado
- **THEN** esses resultados não são prova do processamento Windows; permanece o risco explicitamente aceito em 30/11/2026 de descobrir incompatibilidades após deploy, sem reduzir autorização, limites, retenção, histórico ou recuperação durável nem restaurar integridade JPEG estrita ou isolamento do codec

#### Scenario: Restringir a retomada no ensaio protegido
- **WHEN** o host do ensaio descobre trabalhos na inicialização, em uma operação de foto ou em passagem explícita
- **THEN** somente chaves exatas da lista do protetor ou manifesto participam da seleção SQL antes do limite de dez; lista vazia não admite candidatos. Trabalhos externos, inclusive da mesma empresa, mantêm estado e posse sem I/O. A chave é reconferida antes da posse e no acesso ao storage. A recuperação normal permanece sem esse filtro.

#### Scenario: Foto privada na superfície publicada
- **WHEN** uma foto ativa é lida pela conta da própria empresa e tentada sem sessão, por outra empresa ou diretamente no armazenamento
- **THEN** somente a leitura autorizada pela API entrega os bytes; a resposta usa proteção contra interpretação e cache persistente

#### Scenario: Processador incompatível
- **WHEN** os nativos ou as validações básicas do processador aprovado não funcionam no destino Windows
- **THEN** o envio com falha recuperável não ativa a imagem nem anuncia sucesso e a F7 não é declarada homologada; não se exige processo isolado como substituto e permanece o risco aceito de falha fatal do codec afetar a API

### Requirement: F7-PU-07 — Não ocultar falhas de entrega
A entrega MUST impedir sobreposição de migrations e publicar somente após os gates aprovados. Falha de pacote, configuração, migration ou deploy MUST impedir sucesso global. Recuperação MUST preservar dados e evidências, sem assumir reversão automática de migrations já confirmadas.

#### Scenario: Migration confirmada e deploy falho
- **WHEN** a manutenção do banco termina e a publicação da API falha
- **THEN** o resultado informa estado parcial, mantém a evidência do schema aplicado e exige procedimento compatível, sem executar downgrade destrutivo automático

#### Scenario: Timeout ou indisponibilidade ao abrir a conexão de manutenção
- **WHEN** a abertura da conexão de manutenção retorna SQL `-2` ou `40613`
- **THEN** a manutenção tenta abrir novamente no máximo duas vezes no total, após 15 e 30 s, sem repetir em caso de cancelamento, de outro código ou de falha depois da abertura
- **AND** se não conseguir abrir a conexão, encerra sem iniciar migrations e sem expor dados da conexão

### Requirement: F7-PU-08 — Homologar além do health
O encerramento da change para TCC MUST consolidar as evidências existentes de J-01–J-05, CA-01–CA-12 e F7-01–05, distinguindo cobertura publicada, local, parcial e verificações dispensadas. MUST registrar aceite humano explícito do escopo reduzido. Deploy, health, dispensa ou arquivamento MUST NOT ser apresentados como homologação integral F7/v1, uso operacional autorizado ou cumprimento de metas não aprovadas.

#### Scenario: Somente health passou
- **WHEN** o processo responde ao health mas as jornadas e dependências não foram verificadas
- **THEN** o resultado indica somente disponibilidade do processo e mantém a homologação pendente

#### Scenario: Consolidar aceite
- **WHEN** a entrega publicada é apresentada para encerramento reduzido do TCC
- **THEN** o registro relaciona requisito, cenário, versão, ambiente, resultado e limitação, registra o aceite restrito e as verificações dispensadas, separando execução técnica, homologação integral não obtida e gates anteriores a uso real

#### Scenario: Retirar verificações adicionais do gate da change
- **WHEN** a solicitante aprova a redução de escopo em 01/12/2026
- **THEN** as provas restantes de teclado/auditoria, campos/rótulos da listagem e fotos publicadas/R2 deixam de bloquear o encerramento documental, com as tarefas originais e lacunas preservadas como dispensadas, sem marcar ensaios não realizados como aprovados nem retirar requisitos funcionais do produto

### Requirement: F7-PU-09 — Delimitar origens de acesso ao SQL
O acesso SQL MUST usar endpoint público com firewall por IP: saídas atuais do app e IP individual temporário do runner autorizado. MUST NOT habilitar acesso geral de serviços Azure ou de toda a internet como fallback. Falha de limpeza da regra temporária MUST ser registrada como pendência operacional e falha da execução.

#### Scenario: Autorizar as saídas do aplicativo
- **WHEN** o acesso do App Service ao SQL é configurado ou revisto
- **THEN** a allowlist contempla todas as saídas atuais confirmadas, mantendo autenticação e TLS obrigatórios, sem tratar IP compartilhado como identidade exclusiva

#### Scenario: Finalizar manutenção do runner
- **WHEN** a manutenção termina com sucesso ou falha
- **THEN** a finalização tenta remover e confirmar a remoção somente da regra temporária própria, sem excluir regras preexistentes; falha ou interrupção que deixe a regra exige conferência operacional antes de declarar sucesso global

### Requirement: F7-PU-10 — Exigir publicação explicitamente acionada
Publicação, configuração remota e migrations MUST ocorrer somente por workflow manual autorizado na main, sem gatilho de push. Merges MUST NOT publicar automaticamente. A primeira operação remota MUST depender de aprovação operacional separada; existência de workflow ou aprovação do design não a substitui.

#### Scenario: Integrar código sem publicar
- **WHEN** uma alteração é integrada à main
- **THEN** nenhum deploy, alteração de App Settings ou migration é iniciado apenas por esse push

#### Scenario: Acionar publicação fora da main
- **WHEN** alguém solicita execução de publicação a partir de outra ref
- **THEN** o fluxo recusa as etapas remotas, mesmo que o pacote possa ser compilado ou qualificado sem acesso ao ambiente
