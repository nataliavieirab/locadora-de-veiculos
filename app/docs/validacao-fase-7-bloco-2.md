# F7 — bloco 2: manutenção SQL e privilégio mínimo

Data: 30/11/2026. Change `fase-7-homologacao-publicacao`, tarefas 2.1–2.6,
DT-34 e F7-PU-02/03/04/07. Escopo local, sem publicar ou marcar F7-01–05.
A solicitante declarou validação manual do bloco 1 e autorizou somente este bloco.

## Entrega

- Console em `app/backend/operacao/banco-producao/`, incluído na solution e
  referenciado pelo projeto de testes, sem pacote/dependência adicional.
- Destino Azure SQL e catálogo explicitamente autorizados no ambiente, TLS com
  certificado validado, credenciais distintas, allowlist de opções e saídas
  sanitizadas. O console não aceita segredos/argumentos nem carrega `.env`.
- Migrations existentes fora do runtime; abertura 40613 com duas reconexões
  controladas (15/30 s), sem retry de migration iniciada, downgrade ou rotação
  silenciosa do usuário existente.
- Grants explícitos por tabela/coluna, incluindo OUTPUT de Id das auditorias,
  lock da empresa sem UPDATE, VIEW DEFINITION e SELECT em
  `sys.sql_expression_dependencies`. Sem roles amplas ou DELETE físico.
- Matriz efetiva validada sob impersonação; falha por privilégio excedente não
  corrige ou amplia permissões automaticamente.
- Testes em `app/backend/tests/Locadora.IntegrationTests/Operacao/`. O helper
  `CenarioLocacoesSql` aceita fábrica de contexto restrito apenas para testes;
  os chamadores existentes preservam o comportamento anterior.
- Guia de execução, matriz, rotação, retry e estado parcial:
  `app/backend/operacao/banco-producao/README.md`.

## Verificações e correções observadas

- `scripts/preflight.sh`: aprovado, SQL local saudável; somente aviso do
  working tree preexistente. Não foi necessário iniciar serviço.
- Snapshot do bloco 2: somente 2.1–2.6; início 6/36.
- OpenSpec list/status/instructions: projeto reconhecido, schema
  `prototype-first`, Apply pronto. Isenção de protótipo respeitada, sem UI nova.
- Restore da solution com `--source "$HOME/.nuget/packages"`: somente cache local,
  sem obter dependência remota ou alterar versões centrais.
- Uma execução de `scripts/verificar.sh --backend`: build zero avisos/erros;
  domínio **102/102**, aplicação **66/66**, zero ignorados.
  Logs: `.tmp/verificacao/20261130-080740-21484/`.
- Integração inicial:
  `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Operacao.Manutencao|FullyQualifiedName~Operacao.PermissoesSqlTests' --sem-build`:
  **23 aprovados, 3 falhos, 26 totais**, sem ignorados.
  Logs: `.tmp/verificacao/20261130-080843-22391/`.
  Foram detectados o grant adicional de metadados exigido pelo SQL, códigos reais
  de negação diferentes dos inicialmente esperados e sessão inválida no harness.
- Após alteração da matriz/testes: build corretivo do csproj IntegrationTests
  com `--no-restore`, zero avisos/erros; execução somente de
  `FullyQualifiedName~Operacao.PermissoesSqlTests` com `--sem-build`:
  **6 aprovados, 3 falhos, 9 totais**, sem ignorados.
  Logs: `.tmp/verificacao/20261130-081124-23953/`.
  A guarda passou com os grants mínimos. A segunda execução localizou a falha de
  sessão antes da chamada ao validador, nos comandos administrativos do teste;
  não se atribui mais essa falha ao THROW do validador.
- Correção do harness: conexões de impersonação sem pooling e REVERT explícito;
  código 230 é negação de acesso a coluna, 1088 é objeto ausente **ou sem
  permissão** (neste caso a tabela existente tem acesso positivo provado).
  Segundo build corretivo do csproj IntegrationTests com `--no-restore`:
  zero avisos/erros. Não foram repetidos domínio, aplicação, configuração ou retry
  já verdes e inalterados.
- Reexecução apenas das três provas antes falhas: **2 aprovadas, 1 falha**,
  zero ignoradas; logs `.tmp/verificacao/20261130-081240-24777/`.
  Validador e negações passaram. O lock não falhou após revogar UPDATE(Id):
  esse grant não era necessário. A matriz foi reduzida para INSERT/SELECT(Id)
  em Empresas e o teste passou a exigir ausência de UPDATE junto do lock real.
- Terceiro build corretivo do csproj IntegrationTests com `--no-restore` após
  redução da matriz: zero avisos/erros. Integração final
  `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Operacao.PermissoesSqlTests' --sem-build`:
  **9/9 aprovados**, zero falhos/ignorados.
  Logs: `.tmp/verificacao/20261130-081423-25741/backend-integracao.log`.
- Consolidado por testes distintos: **18** provas de configuração/execução
  aprovadas na execução inicial e inalteradas, mais **9** provas SQL aprovadas
  após as correções, **27** ao todo. Não houve uma nova execução integral dos
  27 depois das correções; não se apresenta o resultado consolidado como tal.
  O loop SQL final comprovou **50 negações** de DDL, DELETE, UPDATE histórico/
  protegido e leituras indevidas, além das provas positivas e da guarda.
- `scripts/verificar.sh --segredos`: aprovado,
  `.tmp/verificacao/20261130-081451-26105/`. Scanner oficial limitado aos padrões
  e arquivos rastreados implementados; não é auditoria exaustiva de segredos.
- `git diff --check`: aprovado.
- `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 2 --conferir`:
  aprovado, **12/36**, nenhuma marcação fora da janela 2.1–2.6.
  Retomada atualizada em `docs/retomada-fase-7-homologacao-publicacao.md`.

## Provas SQL e limites

**Adendo de revisão para PR — 30/11/2026:** correção dirigida de 2.3/2.4
autorizada via `question`, sem executar outros blocos. A validação passou a
recusar impersonação específica de outros usuários e acessos excedentes por
schemas/views/procedures/funções, incluindo grants por coluna e propriedade
de schema, sem novos grants. Doze casos regressivos e dois existentes afetados
executados por `scripts/verificar.sh --integracao --filtro
'FullyQualifiedName~ValidadorRecusa|FullyQualifiedName~MatrizEfetivaRepetida'`:
**14/14 aprovados**, build sem avisos/erros, zero ignorados.
Log `.tmp/verificacao/20261130-113101-24617/backend-integracao.log`.
Não se apresenta esse recorte como nova execução dos 27 anteriores.
Detalhes da revisão em `validacao-entrega-f7-blocos-1-4.md`.

As migrations e grants são aplicados apenas em catálogos descartáveis, removidos
pelas fixtures. O principal sintético é `WITHOUT LOGIN`; negócio, auditoria,
lock e guardas executam sob `EXECUTE AS USER`, com verificação de identidade, não
com administrador como substituto do runtime.

O recorte cobre criação EF dos cadastros/conta/empresa, contratação com revisão,
itens, estimativa e idempotência, fechamento com demonstrativo/itens/componentes,
preço de combustível e sequência, INSERT de auditorias e retorno de Id,
negações DDL/escrita histórica/DELETE/leitura indevida e visibilidade da guarda.
A guarda bloqueia sem VIEW DEFINITION, falha fechada sem acesso à view de
dependências e bloqueia coluna de foto desconhecida.

Migrations reais são repetidas sem novo histórico; falha controlada após
confirmação deixa sete migrations duráveis, sem downgrade/replay automático.
Falha durante migration e indisponibilidade 40613 são ensaios controlados, não
falha real do provedor. Principal preexistente incompatível é rejeitado sem
conversão ou alteração de credencial. A API em **Production** foi exercitada
contra catálogo vazio: health responde e nenhuma tabela é criada.

Não foi criada conta SQL real nem habilitada autenticação contida global no
servidor local. Criação/autenticação contida efetiva, credenciais/grants Azure,
TLS remoto, AutoPause real, rede, Windows e publicação seguem para seus gates
autorizados. Isso não é homologação F7, teste remoto ou autorização de uso real.
PRD/TDD e alterações preexistentes do bloco 1 foram preservados; sem commit,
push, PR, merge, Sync ou Archive.
