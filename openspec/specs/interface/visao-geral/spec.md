# interface/visao-geral Specification

## Purpose

Define o painel administrativo com indicadores reais de frota e retornos da empresa, preservando regras e compatibilidade, com ajustes mínimos de leitura somente quando necessários à superfície aprovada, conforme DT-33.

## Requirements

### Requirement: F6-VG-01 — Totais e disponibilidade por grupo
A visão geral em /painel SHALL exibir frota total, disponíveis por somenteDisponiveis e alugados por estado=EmAberto. As barras por grupo SHALL representar esses mesmos totais com rótulos textuais.

#### Scenario: Exibir indicadores reais
- **WHEN** o administrador abre o painel e as consultas terminam
- **THEN** vê os totais da própria empresa e barras por grupo coerentes com esses dados, sem copiar números ou grupos do Figma

#### Scenario: Frota zero
- **WHEN** as consultas completas retornam frota vazia
- **THEN** o painel apresenta zero como resultado válido, sem percentual indefinido nem confusão com carregamento

### Requirement: F6-VG-02 — Retornos previstos e atrasados
O painel SHALL contar separadamente aluguéis em aberto previstos para o dia civil corrente em America/Sao_Paulo e aqueles cujo retornoPrevistoUtc já passou. MUST percorrer todas as páginas necessárias e MUST NOT usar AtrasoPendente como sinal de atraso real.

#### Scenario: Previsão no dia com horário vencido
- **WHEN** um aluguel em aberto tem retorno previsto no dia corrente em São Paulo e em instante anterior ao atual
- **THEN** integra tanto previstos para hoje quanto em atraso, independentemente do fuso do dispositivo

#### Scenario: Limite do retorno
- **WHEN** retornoPrevistoUtc é exatamente o instante atual
- **THEN** o aluguel ainda não integra em atraso; passa a integrar somente quando esse instante tiver passado

#### Scenario: Consultas com mais de uma página
- **WHEN** os aluguéis em aberto ocupam várias páginas
- **THEN** as contagens consideram todas as páginas e não apenas a tabela visível

### Requirement: F6-VG-03 — Tabela de locações em aberto
A tabela SHALL apresentar placa, condutor, modalidade, retorno previsto e totalConhecido, identificando-o como estimativa não final. As ações SHALL conduzir às rotas existentes; ajustes mínimos/aditivos de leitura só são permitidos diante de lacuna concreta do protótipo aprovado, conforme DT-33, sem alterar regras ou compatibilidade.

#### Scenario: Consultar operação a partir do painel
- **WHEN** o administrador escolhe Nova locação, Ver todas as locações ou Registrar devolução
- **THEN** abre /alugueis/nova, /alugueis ou a lista em EmAberto, respectivamente, sem iniciar devolução sem selecionar contrato

#### Scenario: Resumir a lista sem limitar os indicadores
- **WHEN** a consulta completa encontra mais aluguéis em aberto do que o tamanho padrão de página já utilizado pela listagem
- **THEN** a tabela mostra somente a primeira página, com até 20 itens na ordem retornada pela API, indicação “Exibindo X de Y” e acesso a “Ver todas as locações”, sem novos controles de paginação, filtro ou ordenação no painel
- **AND** os indicadores continuam usando todas as páginas necessárias; o resumo da tabela não limita as contagens

### Requirement: F6-VG-04 — Estados e falha parcial explícitos
O painel SHALL distinguir zero, vazio, carregamento e erro. Falha ao percorrer páginas MUST aparecer como erro e MUST NOT apresentar acumulado parcial como total completo.

#### Scenario: Falha em página posterior
- **WHEN** uma consulta necessária falha após carregar uma ou mais páginas
- **THEN** o indicador dependente mostra erro e permite nova tentativa, sem anunciar conclusão ou converter falha em zero

#### Scenario: Nenhuma locação aberta
- **WHEN** a consulta completa não encontra aluguéis em aberto
- **THEN** os retornos exibem zero e a tabela informa estado vazio compreensível, mantendo as ações permitidas
