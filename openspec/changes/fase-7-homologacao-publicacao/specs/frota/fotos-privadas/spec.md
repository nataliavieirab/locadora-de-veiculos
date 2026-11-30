# Spec Delta

## MODIFIED Requirements

### Requirement: F5-FT-02 — Validar e sanear a imagem
O sistema MUST aceitar somente JPEG e PNG estáticos aprovados nas verificações básicas de assinatura/MIME e decodificação, com entrada até 5 MiB e dimensões positivas até 16 milhões de pixels. MUST aplicar orientação correta, remover metadados pela reencodificação e limitar a saída a 5 MiB. A validação não garante detectar toda corrupção JPEG nem equivale a validação integral estrita.

#### Scenario: Rejeitar imagem inválida
- **WHEN** o arquivo é vazio, animado, tem assinatura/MIME divergentes, formato não aceito, excede os limites ou apresenta corrupção/truncamento detectados pelas verificações básicas ou pelo decoder
- **THEN** o sistema não ativa a foto e a seção identifica o erro associado à seleção, preservando a foto anterior e os dados do veículo

#### Scenario: Sanear imagem aceita
- **WHEN** uma imagem aprovada nas verificações contém metadados ou orientação de câmera
- **THEN** os pixels são apresentados na orientação correta e a leitura da imagem saneada não contém os metadados originais nem o nome original do arquivo

#### Scenario: Distinguir arquivo de envelope HTTP
- **WHEN** uma imagem válida de até 5 MiB é enviada em multipart com corpo total de até 5 MiB mais 64 KiB
- **THEN** o overhead não causa rejeição pelo limite de arquivo, mas arquivo ou saída acima de 5 MiB ou corpo acima de 5 MiB mais 64 KiB são rejeitados, sem ativar a foto

#### Scenario: Limitação da integridade JPEG
- **WHEN** um JPEG contém corrupção que não é detectada pelas verificações básicas e a decodificação retorna sucesso
- **THEN** não se exige sua rejeição por uma validação estrita adicional; eventual ativação continua condicionada a reencode de pixels, saída dentro dos limites e todas as regras de autorização e consistência, sem servir os bytes originais

### Requirement: F5-FT-08 — Limitar abuso de processamento
O sistema MUST admitir uma leitura/saneamento por processo da API, sem fila, com prazo cooperativo de 15 s após aquisição da vaga e ligado ao cancelamento da requisição. MUST manter a vaga até término real e tratar erros recuperáveis sem ativar imagem inválida. Não há isolamento, teto exclusivo de memória, interrupção forçada em prazo fixo ou garantia de conter falha nativa fatal/pressão de memória.

#### Scenario: Processador ocupado
- **WHEN** outro processamento já ocupa a capacidade do processo da API
- **THEN** a requisição é rejeitada temporariamente e a seção informa indisponibilidade e permite nova tentativa manual

#### Scenario: Admitir antes de carregar o multipart
- **WHEN** um envio já autorizado inicia a leitura do arquivo
- **THEN** ele já possui a única vaga de leitura/saneamento; requisições concorrentes não carregam integralmente outros arquivos antes de descobrir que a capacidade está ocupada

#### Scenario: Limite de tempo ou memória
- **WHEN** uma solicitação de cancelamento por prazo é observada em etapa cooperativa ou uma alocação retorna falha recuperável de memória
- **THEN** o envio não ativa a nova foto, a foto anterior permanece e nenhum detalhe interno é exposto; isso não estabelece teto exclusivo de 256 MiB, encerramento nativo em 10 s ou resposta controlada em caso de falha fatal da API

#### Scenario: Falha recuperável de processamento
- **WHEN** a validação, decodificação, reencodificação ou dependência nativa apresenta uma falha recuperável detectada
- **THEN** o sistema rejeita o envio sem ativar a nova foto, mantém a foto anterior e os dados do veículo e apresenta erro associado à seção sem expor detalhes internos

#### Scenario: Cancelamento cooperativo
- **WHEN** o cancelamento é observado em uma etapa cooperativa antes da preparação e ativação da nova foto
- **THEN** a operação não prossegue para ativar a imagem cancelada e a foto anterior permanece, sem anunciar sucesso; a vaga é liberada somente após o término real do processamento

#### Scenario: Cancelamento solicitado durante chamada nativa
- **WHEN** o cancelamento é solicitado enquanto decode ou encode nativo ainda está executando
- **THEN** o pedido de cancelamento não é apresentado como prova de encerramento da chamada nem libera a vaga antecipadamente; não há promessa de liberação em prazo fixo

#### Scenario: Prazo cooperativo vencido
- **WHEN** o prazo de 15 s da leitura/saneamento vence e o cancelamento é observado, inclusive após retorno da chamada nativa
- **THEN** o resultado é descartado antes de preparar ou enviar a nova foto ao armazenamento; a conexão ainda aberta recebe erro controlado sem sucesso anunciado, e a vaga só é liberada após término real, sem prometer execução máxima de 15 s

#### Scenario: Falha fatal ou pressão de memória
- **WHEN** o codec sofre falha nativa fatal ou seu consumo de memória compromete o processo da API
- **THEN** o contrato não garante disponibilidade das demais rotas nem resposta de erro controlada dessa execução; a retomada posterior preserva os protocolos duráveis existentes, sem presumir sucesso de operação cuja resposta se perdeu
