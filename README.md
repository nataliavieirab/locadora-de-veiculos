# Vértice — Gestão de locadoras de veículos

**Da saída à devolução, cada veículo, cada contrato e cada detalhe no lugar.**

O Vértice reúne a operação da locadora em um só sistema: acompanhe a disponibilidade da frota, registre contratos e feche cada devolução com um demonstrativo que explica o valor cobrado.

[**Abrir demonstração**](https://yellow-ground-054423910.3.azurestaticapps.net/entrar) · [Explorar recursos](#o-que-o-sistema-faz) · [Rodar localmente](#execução-local)

<!-- ![Painel do Vértice com navegação lateral, indicadores de frota, retornos e locações em aberto](docs/capturas/visao-geral.png) -->

<!--*Visão geral do Vértice: disponibilidade da frota, retornos previstos e locações em aberto.* -->

## O que o sistema faz

| Área | O que você pode fazer |
| --- | --- |
| **Visão geral** | Acompanhar veículos disponíveis e alugados, locações abertas e retornos previstos ou em atraso. |
| **Frota e planos** | Organizar veículos por grupo, adicionar fotos privadas e oferecer planos Diário, Controlado ou Livre. |
| **Clientes e condutores** | Cadastrar pessoas físicas e jurídicas, vincular condutores e validar a CNH na contratação. |
| **Preços e serviços** | Configurar taxas fixas ou diárias, seguros opcionais e preços de combustível por vigência. |
| **Locações** | Estimar o valor com a caução separada, contratar um veículo disponível e editar contratos abertos. |
| **Devoluções e histórico** | Registrar quilometragem e combustível, revisar a cobrança detalhada e liberar o veículo ao concluir. O demonstrativo fica disponível no histórico. |

Cada locadora administra seus próprios dados. O sistema impede duas locações abertas para o mesmo veículo e preserva os valores contratados mesmo quando os preços do catálogo mudam.

## Tecnologias

| Área | Tecnologias |
| --- | --- |
| **Interface** | Angular 22, TypeScript, Tailwind CSS e Lucide |
| **Backend** | C#, .NET 10, ASP.NET Core, Identity, JWT e OpenAPI |
| **Banco e fotos** | Entity Framework Core, SQL Server, Azure SQL, SkiaSharp e Cloudflare R2 |
| **Infraestrutura** | Docker Compose, Azure Static Web Apps, Azure App Service e GitHub Actions |
| **Testes** | MSTest, Vitest e Playwright |

## Arquitetura e estrutura

A interface Angular consome uma API REST em .NET. O backend é um monólito modular em **Clean Architecture**: as regras de locação ficam separadas da interface, do banco e do armazenamento de fotos. O navegador acessa os dados e as fotos privadas pela API.

```text
app/
├── frontend/                            Interface Angular
├── backend/
│   ├── Locadora.slnx                    Solução .NET
│   ├── src/
│   │   ├── Locadora.Domain/             Regras de negócio e cálculos
│   │   ├── Locadora.Application/        Casos de uso
│   │   ├── Locadora.Infrastructure/     Banco, identidade e armazenamento
│   │   └── Locadora.Api/                Endpoints e autenticação
│   └── tests/                           Testes do backend
└── e2e/                                 Jornadas no navegador
```

## Execução local

**Pré-requisitos:** Git, SDK .NET `10.0.112` (ou patch posterior na mesma faixa), Node.js `24.21.0`, npm `11.19.0` e Docker com Compose v2. O SQL Server local usa uma imagem `x86_64`.

### 1. Baixe o repositório e inicie o banco

```bash
git clone https://github.com/nataliavieirab/locadora-de-veiculos.git
cd locadora-de-veiculos
```

Na raiz, crie o arquivo `.env` com uma senha forte para o SQL Server local:

```dotenv
MSSQL_SA_PASSWORD='<SENHA_LOCAL>'
```

```bash
docker compose up -d --wait sqlserver
```

### 2. Configure e inicie a API

Crie um JSON privado **fora do repositório** com a senha do `.env` e uma chave JWT de 32 bytes em Base64. Para gerar a chave, use `openssl rand -base64 32`.

```json
{
  "ConnectionStrings:Locadora": "Server=127.0.0.1,1433;Database=locadora_dev;User ID=sa;Password=<SENHA_LOCAL>;Encrypt=True;TrustServerCertificate=True",
  "Autenticacao:Jwt:Chaves:v1": "<CHAVE_BASE64>"
}
```

```bash
cd app/backend
dotnet restore Locadora.slnx --locked-mode
dotnet user-secrets set --project src/Locadora.Api < /caminho/privado/locadora-secrets.json
dotnet run --project src/Locadora.Api --launch-profile http
```

Em `Development`, a API aplica as migrations ao iniciar em `http://localhost:5285`.

<details>
<summary>Habilitar fotos localmente no Linux (opcional)</summary>

Crie um diretório privado com permissão `0700`, fora de `wwwroot` e sem links simbólicos no caminho. Inclua no JSON `Fotos:Provedor` com valor `Local` e `Fotos:RaizPrivada` com o caminho absoluto do diretório antes de importar os User Secrets.

</details>

### 3. Inicie a interface

Em outro terminal, a partir da raiz:

```bash
cd app/frontend
npm ci
npm start -- --host localhost --port 4200
```

Abra [http://localhost:4200](http://localhost:4200) e escolha **Criar empresa e conta**. Para testar a jornada completa, cadastre um grupo e um plano, um veículo, um cliente e um condutor. Configure o preço do combustível do veículo, registre a locação e conclua a devolução.

## API

A API local oferece [OpenAPI em JSON](http://localhost:5285/openapi/v1.json) e o endpoint de saúde do processo [`/health`](http://localhost:5285/health).

| Ação | Endpoint |
| --- | --- |
| Criar empresa e conta | `POST /api/v1/registro` |
| Entrar | `POST /api/v1/session/login` |
| Consultar a frota | `GET /api/v1/veiculos` |
| Estimar uma locação | `POST /api/v1/alugueis/estimativas` |
| Simular uma devolução | `POST /api/v1/alugueis/{id}/devolucao/previa` |
| Concluir uma devolução | `POST /api/v1/alugueis/{id}/devolucao` |

Envie `Authorization: Bearer <token>` nas rotas protegidas.

## Testes automatizados

Depois de instalar as dependências, execute na raiz do repositório com Bash e Python 3:

```bash
scripts/verificar.sh --backend     # Build e testes de domínio e aplicação
scripts/verificar.sh --front       # Testes de interface
scripts/verificar.sh --integracao  # Testes de integração com SQL Server
```

Os testes de integração e de ponta a ponta usam o SQL Server local. Para rodar o Playwright, execute primeiro `scripts/verificar.sh --backend` e deixe livres as portas `4200` e `5285`: a própria suíte inicia a interface e a API.

```bash
(cd app/e2e && npm ci && npx playwright install chromium)
scripts/verificar.sh --e2e
```

**Desenvolvimento:** [Natalia Bortoli Vieira](https://github.com/nataliavieirab).
