# Manutenção SQL — DT-34

Ferramenta console .NET 10, sem CLI global ou pacote novo. Reutiliza as migrations
versionadas e o `LocadoraDbContext` da Infrastructure. Não é chamada pela API.
Atende ao recorte local de F7-PU-02/03/04/07; não provisiona Azure, não configura
oferta/firewall e não concede autorização para publicação.

## Entrada segura e destino

O processo não aceita argumentos. As variáveis abaixo devem ser injetadas pelo
executor autorizado, sem valores no terminal, histórico, Git, chat ou artefatos:

- `LOCADORA_MANUTENCAO_AMBIENTE`: ambiente `Production`.
- `LOCADORA_MANUTENCAO_SERVIDOR_AUTORIZADO`: hostname Azure SQL aprovado.
- `LOCADORA_MANUTENCAO_BANCO_AUTORIZADO`: catálogo previamente criado/aprovado,
  nunca `master`.
- `LOCADORA_MANUTENCAO_CONEXAO`: conexão somente do processo de manutenção.
- `LOCADORA_RUNTIME_CONEXAO`: conexão do usuário contido exclusivo da API.

As duas conexões devem apontar exatamente para o mesmo catálogo autorizado e
`tcp:<hostname aprovado>,1433`, com SQL Authentication, usuários e senhas
distintos, TLS obrigatório (`Encrypt=True` ou Strict) e
`TrustServerCertificate=False`. Segredos não são argumentos. A senha tem entre
16 e 128 caracteres; identificadores aceitam letras ASCII, números e underscore,
começando por letra. Opções de conexão são allowlistadas: não há failover,
arquivo anexado, autenticação integrada ou destino alternativo.

O operador deve conferir os nomes aprovados fora da ferramenta: repetir um
destino indevido nas variáveis de autorização não equivale a aprovação humana.
Antes das migrations, a conexão confirma catálogo e EngineEdition Azure SQL.
Não existe modo público de execução local que afrouxe TLS/destino.

Após build/publish autorizado, executar o assembly da ferramenta sem argumentos
(`dotnet Locadora.Manutencao.dll` no diretório do artefato).
Não adicionar essa chamada ao startup da API. Somente a conexão runtime vai para
`ConnectionStrings__Locadora` no App Service. A conexão de manutenção não vai ao
servidor da API. O caminho de migrations automático existente é exclusivo de
Development; o teste dirigido desta fase exercita explicitamente Production
contra catálogo vazio.

## Sequência, retry e recuperação

1. Validar toda a configuração antes de conectar.
2. Abrir a conexão de manutenção; somente SQL **40613** (indisponibilidade)
   ou **-2** (timeout) nessa abertura admite até duas novas tentativas no total,
   após 15 e 30 segundos. Outros erros, cancelamento, verificação do destino,
   grants e conexão runtime não repetem.
   `ConnectRetryCount=0` e pooling desativado impedem reconexão implícita.
3. Aplicar as migrations existentes com conexão aberta e sem
   `EnableRetryOnFailure`, logging sensível ou transação externa ao migrator.
   O EF administra as transações/lock de migrations. Não criar schema de negócio
   novo nem editar migration aplicada para esta operação.
4. Criar usuário contido somente se ausente, por comando parametrizado que
   constrói `CREATE USER` com `QUOTENAME`. Principal existente deve ser SQL_USER
   com autenticação DATABASE; não converter login, guest ou usuário sem login.
5. Aplicar grants explícitos e validar permissões efetivas por impersonação,
   incluindo colunas, roles, DDL, outros usuários, schemas e objetos sem acesso.
6. Abrir a conexão runtime e confirmar catálogo/usuário, sem sysadmin/CONTROL.

Usuário contido existente **não recebe ALTER USER nem nova senha**. A senha
informada precisa autenticar esse usuário; divergência interrompe a validação.
Não há tentativa de “corrigir” senha ou ampliar grants fora da matriz.
`CREATE USER` pode ser capturado por tracing SQL administrativo: é risco residual,
não garantia de que o segredo jamais exista na infraestrutura do provedor.

Falha retorna código 1, fase sanitizada e, quando disponível, somente o número
do erro SQL, sem mensagem do driver, stack, inner exception, usuário, conexão
ou senha; sucesso retorna 0. A abertura e a validação do destino têm fases
distintas. As reconexões autorizadas registram somente o número e a espera.
O aviso de estado parcial é conservador. Migrations confirmadas, usuário criado
ou grants anteriores à falha podem continuar duráveis. Não há downgrade,
transação única envolvendo todas as etapas nem repetição automática de
migration iniciada. Antes de reexecutar,
conferir histórico/schema, principal, grants e resultado da conexão runtime.
Nova execução explícita só aplica migrations pendentes; não usar a idempotência
do histórico como autorização para replay cego de uma migration interrompida.

Rotação é procedimento manual coordenado: interromper as mutações afetadas,
alterar a senha contida no canal SQL seguro, atualizar o segredo runtime no
executor/App Service, validar autenticação e retomar. Não imprimir comando
sensível nem salvar valores nas evidências. Incidente exige rotação e registro
sanitizado; esta ferramenta não automatiza esse procedimento.

## Matriz de grants

Fonte executável: `MatrizPermissoes.cs`. Sem roles de banco, grants em schema,
`db_owner`, `db_ddladmin`, `db_datareader` ou `db_datawriter`.
Não há DELETE físico em nenhuma tabela.
Os grants são aditivos e sua repetição não revoga direitos preexistentes: a
validação recusa direitos excedentes, cabendo ao operador corrigir explicitamente
um principal legado antes de nova execução. Isso inclui eventual UPDATE(Id) em
Empresas, que não faz parte da matriz final.

- **Empresas:** INSERT, SELECT(Id), sem UPDATE. A prova SQL restrita confirmou
  que o `SELECT Id WITH (UPDLOCK,HOLDLOCK)` real funciona sem UPDATE(Id);
  a matriz não concede o privilégio que se supunha necessário inicialmente.
- **AspNetUsers:** SELECT/INSERT/UPDATE, compatível com o UserStore Identity
  que atualiza a conta inteira. Nenhum acesso a AspNetUserClaims/Logins/Tokens.
- **SessoesAutenticacao:** SELECT/INSERT; UPDATE apenas VersaoAcesso/RevogadaEm.
- **RefreshesSessao:** SELECT/INSERT; UPDATE apenas ConsumidoEm.
- **Grupos, Planos, Veiculos, Clientes, VinculosClientes, Condutores,
  TaxasServicos, PrecosSeguros:** SELECT/INSERT/UPDATE das entidades mutáveis.
  Isolamento por empresa e transições continuam na aplicação, não em RLS.
- **Alugueis:** SELECT/INSERT; UPDATE apenas ClienteId, CondutorId, VeiculoId,
  PlanoId, RetornoPrevistoUtc, HodometroInicial, NumeroRevisaoAtual, Estado,
  ExcluidoEmUtc e AlteradoEmUtc. SaidaUtc não é atualizável pelo principal.
- **PrecosCombustiveis, RevisoesContrato, ItensContratados,
  DemonstrativosEstimados, ComponentesEstimativa, ComandosIdempotentes,
  DemonstrativosFinais, ItensDevolucao, ComponentesFinal:** SELECT/INSERT
  somente. A sequência OrdemVigenciaCombustivel é usada pelo DEFAULT sob a cadeia
  de propriedade dbo, sem grant direto sobre a sequência.
- **FotosObjetos:** SELECT/INSERT; UPDATE Estado, AlteradoEmUtc, RemovidaEmUtc,
  ExcluirAposUtc. Sem mudança de chave, destino, hash ou origem.
- **TrabalhosObjetos:** SELECT/INSERT; UPDATE Tipo, Estado, TokenPosse, LeaseAteUtc,
  Tentativas, ProximoProcessamentoUtc, CodigoFalha, UltimaFalhaEmUtc,
  EnvioConfirmadoEmUtc e AlteradoEmUtc.
- **AuditoriasAcesso/AuditoriasCadastro:** INSERT e SELECT(Id), inclusive
  `OUTPUT INSERTED.Id`. Sem leitura de valores, UPDATE ou DELETE.
- **Banco:** CONNECT e VIEW DEFINITION. A visibilidade completa é exigida pela
  guarda de referências de fotos; não dá DDL nem leitura de dados. Sua ausência
  faz a guarda bloquear remoção. `__EFMigrationsHistory` não tem acesso runtime.
- **Metadados de dependências:** SELECT explícito apenas em
  `sys.sql_expression_dependencies`, exigido junto de VIEW DEFINITION pela consulta
  real da guarda. Sem esse grant o SQL recusa a consulta; não há liberação de
  remoção ou concessão de db_owner como fallback.

`ValidarAsync` inventaria sob manutenção e compara direitos efetivos sob runtime
de cada coluna/tabela com a matriz. Também recusa impersonação específica de
outros usuários (inclusive dbo), direitos de controle desses principais,
propriedade/grants em schemas e acesso a views/procedures/funções fora da matriz,
inclusive grants por coluna e caminhos indiretos por cadeia de propriedade.
VIEW DEFINITION e SELECT em `sys.sql_expression_dependencies` permanecem.
Roles explícitas e permissões amplas também são recusadas. Permissão inesperada
interrompe; não é revogada ou “corrigida” automaticamente. Mudança futura de
schema/acessos exige revisar a matriz e os testes, não copiar grants de outro
projeto. Não se promete defesa contra administrador SQL que altere os grants
depois da validação.

## Provas e limites do ambiente local

Testes em `tests/Locadora.IntegrationTests/Operacao/` usam catálogo descartável,
principal `WITHOUT LOGIN` e impersonação SQL real. O administrador só cria schema,
principal e grants e faz mudanças controladas de metadados. O negócio e as
negações executam como principal restrito, não como dbo.

Não se habilita `contained database authentication` global nem se cria login real
no SQL Developer. Essa prova **não comprova autenticação contida, TLS remoto,
AutoPause 40613 real ou grants do Azure**. Abertura/retry/estado parcial têm testes
controlados; migrations, permissões, negócio, auditoria e guarda são SQL real.
Criação/autenticação contida efetiva permanece para o bloco 5 autorizado. Oferta
gratuita/AutoPause/firewall não são configurados nem presumidos por este console.

Referências de API consultadas no bloco: documentação oficial EF Core
`managing-schemas/migrations/applying`, `miscellaneous/connection-resiliency`
e SQL Server `metadata-visibility-configuration`/`CREATE USER` via Context7.
Não havia índice específico EF 10.0.12: foi servida a documentação corrente;
o código é compilado contra os pacotes centrais existentes 10.0.12.
Na revisão de entrega, consultadas também `HAS_PERMS_BY_NAME`,
`sys.fn_my_permissions` e `GRANT` de objetos via Context7 para a verificação
de privilégios excedentes específicos e indiretos.
