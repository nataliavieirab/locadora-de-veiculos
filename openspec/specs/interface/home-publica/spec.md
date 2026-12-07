# interface/home-publica Specification

## Purpose

Apresenta o Vértice a empresas locadoras e encaminha visitantes e administradores aos pontos de acesso existentes, sem expor a operação privada.

## Requirements

### Requirement: Home institucional disponível na raiz
A interface SHALL apresentar a home institucional em `/` para visitantes e administradores, sem redirecionamento automático e sem aguardar dados privados. Rastreabilidade: RF-20, RNF-01/02/04, J-01, CA-13 e DT-39.

#### Scenario: Visitar com ou sem sessão
- **WHEN** a raiz é aberta diretamente, recarregada ou visitada na aba com uma sessão ativa
- **THEN** a mesma home é apresentada com a proposta administrativa, áreas informativas e CTAs, sem redirecionamento ou identificação privada

#### Scenario: Navegar pela apresentação
- **WHEN** o visitante aciona um link de seção visível na navegação da home
- **THEN** encontra a seção correspondente no mesmo documento, com hierarquia de títulos e acesso ao conteúdo e aos CTAs também em largura estreita

### Requirement: Encaminhamento para acesso e registro existentes
Os CTAs SHALL levar ao login, painel ou registro já existente, conforme ação e sessão da aba. As rotas protegidas MUST conservar os controles existentes de acesso, independentemente de como foram alcançadas.

#### Scenario: Acessar como visitante
- **WHEN** a pessoa aciona “Acessar o sistema” sem sessão local, inclusive depois de recarregar a home
- **THEN** abre `/entrar`; a visita à home não cria sessão nem muda o fluxo de login

#### Scenario: Acessar com sessão ativa
- **WHEN** a pessoa aciona “Acessar o sistema” com sessão ativa na mesma aba
- **THEN** abre `/painel` sujeito ao guard e às verificações existentes, sem consultar sessão apenas para renderizar a home

#### Scenario: Encaminhar ao registro
- **WHEN** a pessoa aciona “Criar conta”
- **THEN** abre `/registrar` e segue o registro existente de empresa e conta administrativa

### Requirement: Prévia pública exclusivamente ilustrativa
A home SHALL identificar a prévia da operação como ilustrativa, oferecendo alternativa textual e sem ações, foco interno ou dados protegidos. MUST NOT simular operação real ou representar incorretamente cálculo, disponibilidade ou caução.

#### Scenario: Consultar a prévia com qualquer modalidade de entrada
- **WHEN** o visitante chega à prévia visual ou a consulta com tecnologia assistiva
- **THEN** recebe contexto de que é uma representação do painel; não encontra campos, links, controles ou ações dentro do mockup, nem nomes, fotos, placas ou valores de operação real
- **AND** números ilustrativos, se usados, são coerentes com as regras reais; a prévia não apresenta oferta de aluguel ou promessa de cobrança definitiva
