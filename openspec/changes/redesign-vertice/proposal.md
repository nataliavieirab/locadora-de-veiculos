# Proposal

## Why

O Vértice hoje abre diretamente o fluxo de acesso e usa a identidade da F6. O redesign aprovado dá ao produto uma apresentação pública para locadoras e leva a nova linguagem visual ao aplicativo, preservando a operação administrativa existente.

## What Changes

- Substituir o redirecionamento da raiz pela home pública `/`, visitável com ou sem sessão. “Acessar o sistema” leva a `/painel` ou `/entrar` conforme a sessão da aba; “Criar conta” encaminha ao registro existente em `/registrar`. A prévia da operação é uma ilustração estática, isolada de dados das empresas.
- Adotar marca, favicon, DM Sans/Instrument Serif, paletas escura e clara e componentes visuais da referência final do Figma Make. Disponibilizar alternador de tema somente por ícone na home, login, registro e shell administrativo.
- Reproduzir com a máxima fidelidade visual possível a composição do ZIP final no acesso, visão geral e nas superfícies cobertas de frota, clientes e planos. O shell compartilhado mostra o contexto no header global, sem breadcrumb duplicado; preserva rotas, abas, data real, interações e guards do Angular. Nas superfícies sem quadro direto, reproduzir a hierarquia, densidade, proporções, componentes, estados e papéis de cor do mesmo design system, preservando a composição funcional.
- Tratar a fidelidade em claro e escuro como critério de aceite dos HTMLs e da implementação: comparar em viewports equivalentes, inspecionar estilos computados e corrigir divergências visuais antes de submeter cada etapa à aprovação.
- Validar contraste, reflow, zoom, teclado, foco, Escape, sobreposições e movimento reduzido em ambos os temas. Preservar mensagens e estados reais, foto privada, consulta de veículo em rota própria, diálogo de edição de plano e cálculo do atraso por instante.
- Fora do recorte: fluxo para clientes/condutores finais, consulta ou gravação simulada do protótipo, novos fluxos administrativos, dados ou APIs, mudança de regra de negócio, publicação e homologação.

## Capabilities

### New Capabilities

- `interface/home-publica`: apresentação institucional para locadoras, encaminhamento ao acesso existente e prévia pública ilustrativa.

### Modified Capabilities

- `interface/identidade-navegacao`: precedência visual, marca, temas, shell, breadcrumb, superfícies e critérios de acessibilidade responsiva.
- `acesso/sessao`: explicitar que a perda da sessão local pede novo login ao acessar a operação protegida, preservando a visita à raiz pública.

## Impact

- **Produto e técnica:** PRD RF-20/CA-13 e complemento de RNF-04/CA-11; RF-01–19, RN-01–09 e demais critérios preservados. TDD DT-39–41 delimitam a revisão da referência visual histórica da F6 (DT-32/33).
- **Frontend:** `app/frontend` (rota raiz, tema, ativos locais, acesso, shell, painel e apresentação dos módulos). `interface/visao-geral`, as specs de cadastro, fotos e locações continuam normativas para os fluxos e dados.
- **Contratos:** nenhum ajuste de API, persistência, autenticação, infraestrutura ou configuração de publicação previsto. O ZIP final é referência visual; a execução futura continua na stack Angular existente.
