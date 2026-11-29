# Spec Delta

## ADDED Requirements

### Requirement: F6-VE-01 — Filtrar disponibilidade na frota
A listagem SHALL exibir somente disponíveis usando somenteDisponiveis já suportado, combinável com grupo e agrupamento existentes, sem expor aluguelEmEdicaoId fora da edição de contrato.

#### Scenario: Restringir a disponíveis
- **WHEN** o administrador marca somente disponíveis e escolhe um grupo
- **THEN** a lista mostra veículos desse grupo sem aluguel aberto, preservando paginação e agrupamento

### Requirement: F6-VE-02 — Consultar detalhe somente leitura
A rota protegida /veiculos/:id SHALL apresentar os campos cadastrais existentes e foto privada quando houver, no shell Vértice. O detalhe MUST ser somente leitura; criação, edição e envio opcional da foto MUST permanecer no drawer.

#### Scenario: Abrir veículo com foto
- **WHEN** o administrador abre o detalhe de veículo da própria empresa com foto ativa
- **THEN** vê campos e imagem obtida pela API autenticada, sem URL pública ou acesso direto ao armazenamento

#### Scenario: Abrir veículo sem foto
- **WHEN** o administrador abre veículo válido sem foto
- **THEN** vê os dados cadastrais e ausência de imagem explicitamente informada, sem impedir consulta nem exigir upload

#### Scenario: Editar sem transformar o detalhe em formulário
- **WHEN** o administrador usa a ação existente de criar ou editar veículo
- **THEN** o editor permanece no drawer e conserva campos, seleção opcional de foto, bloqueios, resultado parcial e recuperação existentes

### Requirement: F6-VE-03 — Estados de consulta da frota
Lista e detalhe SHALL distinguir carregamento, vazio ou indisponibilidade do registro e erro. Falha na foto MUST mostrar alternativa acessível sem bloquear a leitura dos dados já carregados.

#### Scenario: Falhar consulta do detalhe
- **WHEN** o carregamento do veículo falha ou o identificador não está disponível para a empresa
- **THEN** a tela informa falha ou indisponibilidade sem apresentar dados de outra empresa e oferece retorno à lista

#### Scenario: Falhar somente a foto
- **WHEN** o veículo carrega mas a leitura da imagem falha
- **THEN** o detalhe conserva os dados e apresenta erro de imagem com alternativa acessível, sem tratar falha como ausência confirmada
