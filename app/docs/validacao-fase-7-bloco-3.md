# F7 — bloco 3 — preparação de pacotes e configuração

> **Atualização de critérios em 30/11/2026:** a qualificação Windows separada
> deixou de ser obrigatória. O resultado original abaixo é histórico, não um gate
> atual. A reconciliação de 3.2 está em
> `validacao-fase-7-pendencias-3.2-4.5.md`; prova real de fotos permanece em 5.6/6.4.

Data: 30/11/2026. Branch `feat/fase-7-homologacao-publicacao`.
Escopo autorizado: tarefas 3.1–3.6. PRD/TDD e trabalho preexistente preservados.
DT-06/17/36; F7-PU-01/04/05/06.

**3.1, 3.3–3.6 atendidas localmente; 3.2 preparada, mas aberta.**
Sem Windows real nesta sessão, nenhum pacote foi qualificado para publicação.
Sem Azure/R2, dispatch, instalação adicional, commit, push, PR ou merge.

## Evidências

- Preflight aprovado, SQL local saudável; aviso de alterações preexistentes.
- Snapshot bloco 3: 12/36 inicialmente, janela exclusiva 3.1–3.6.
- Restore inicial do RID com cache falhou NU1101 ao procurar packs de runtime/host
  Windows não disponíveis. Corrigido desabilitando download desses packs
  desnecessários para framework-dependent/sem apphost, sem adquirir pacotes novos.
  Restore do mesmo RID pelo cache aprovado; seis lockfiles gerados (quatro `src/`,
  projeto de testes dedicado e ensaio Windows).
- Publish inicial detectou PDB transitivo/nativo. Acrescentada exclusão no alvo
  `ComputeFilesToPublish`; publish seguinte aprovado. Após a alteração do friend
  assembly, pacote atual novamente produzido por
  `bash operacao/publicar-pacote.sh <diretório-novo>`: restore locked-mode,
  Release/win-x64, sem apphost/runtime embarcado, sem avisos/erros.
- Pacote atual: `.tmp/pacote-f7-b3-atual/`, **59 arquivos**. Script aprovou inventário,
  web.config framework-dependent e PE x64 de Skia/SNI; inspeção adicional confirmou
  `msalruntime.dll` também PE x64. Sem appsettings, Development, PDB, assets Linux/macOS,
  filho, protocolo, TurboJPEG, `.native-fotos` ou propriedades privadas.
- `dotnet test tests/Locadora.Processamento.Tests/Locadora.Processamento.Tests.csproj`
  com Release/RID/propriedades do recorte, `--no-restore --list-tests --filter
  'FullyQualifiedName~ProcessamentoImagemTests|FullyQualifiedName~AdmissaoImagemTests'`:
  compilação aprovada e **14 casos descobertos**, sem inicialização/conexão SQL.
  **Não executados:** nativos Windows ou casos verdes existentes do bloco 1.
- Build dirigido de `ensaios/Fotos.Windows/Fotos.Windows.csproj` aprovado sem avisos
  ou erros. Validação independente detectou CRC IDAT incorreto na primeira fixture;
  corrigida a fixture fonte e confirmados todos os CRCs. Isso não é execução do
  ensaio no Windows. Qualificação real permanece bloqueante.
- Verificador independente executou somente
  `scripts/verificar.sh --front --include src/app/core/configuracao.spec.ts --include src/app/core/api.interceptor.spec.ts`:
  **35/35**, dois specs. Log `.tmp/verificacao/20261130-083137-35659/front-testes.log`.
- Uma única execução
  `URL_API_PUBLICA=https://locadora-sintetica.azurewebsites.net scripts/verificar.sh --front-build`:
  aprovada. Log `.tmp/verificacao/20261130-083150-35861/front-build.log`.
  URL sintética, sem requisição remota ou publicação.
- `node scripts/verificar-bundle.mjs` com a mesma origem pública: **34 arquivos**
  inspecionados em `dist/frontend/browser`, origem presente, exclusões/fallback
  corretos e nenhum padrão privado conhecido. A tentativa sem variável foi recusada;
  a primeira inspeção configurada confundiu os termos de negação `.localhost`
  do validador com URL de chamada. Ajustado apenas o inspetor para identificar
  URLs locais; bundle e testes verdes não foram reconstruídos/repetidos.
- Subprocesso de `scripts/build.mjs` sem origem: exit 1 e mensagem sanitizada antes
  de chamar Angular. Node emite aviso `MODULE_TYPELESS_PACKAGE_JSON` ao importar
  TypeScript no script; sem falha de build ou mudança de módulos/dependências.
- Configurador App Service: **6/6 testes sintéticos** iniciais, sem ARM; teste de
  ausência de transporte fortalecido e reexecutado isoladamente, aprovado.
  Mescla, chaves antigas, remoção do filho, destinos/TLS, aspas SQL, mapa JWT,
  configuração inválida, confirmação divergente e erros sem valores exercitados.
- Após preservar também nomes literais de settings alheios à Locadora na mescla,
  os seis testes afetados foram reexecutados: **6/6 aprovados**.
- Parser PowerShell aprovou `qualificar-windows.ps1`; chamada local recusada pelo
  gate Windows x64 antes de qualquer restore/teste. `bash -n` do empacotador aprovado.
- `scripts/verificar.sh --segredos` aprovado, log
  `.tmp/verificacao/20261130-083757-39155/`; `git diff --check` aprovado.

## Inventário do pacote atual

Núcleo: `Locadora.Api.dll`, `.deps.json`, `.runtimeconfig.json`,
`.staticwebassets.endpoints.json`, `Locadora.Application.dll`,
`Locadora.Domain.dll`, `Locadora.Infrastructure.dll`, `web.config`.
Nativos: `libSkiaSharp.dll`, `Microsoft.Data.SqlClient.SNI.dll`, `msalruntime.dll`.
Demais arquivos são assemblies de dependências e 13 satélites de idioma SqlClient:

```text
AWSSDK.Core.dll
AWSSDK.Extensions.Numerics.dll
AWSSDK.S3.dll
Azure.Core.dll
Azure.Identity.dll
Microsoft.AspNetCore.Authentication.JwtBearer.dll
Microsoft.AspNetCore.Identity.EntityFrameworkCore.dll
Microsoft.AspNetCore.OpenApi.dll
Microsoft.Bcl.AsyncInterfaces.dll
Microsoft.Bcl.Cryptography.dll
Microsoft.Data.SqlClient.dll
Microsoft.EntityFrameworkCore.Abstractions.dll
Microsoft.EntityFrameworkCore.Relational.dll
Microsoft.EntityFrameworkCore.SqlServer.dll
Microsoft.EntityFrameworkCore.dll
Microsoft.Identity.Client.Broker.dll
Microsoft.Identity.Client.Extensions.Msal.dll
Microsoft.Identity.Client.NativeInterop.dll
Microsoft.Identity.Client.dll
Microsoft.IdentityModel.Abstractions.dll
Microsoft.IdentityModel.JsonWebTokens.dll
Microsoft.IdentityModel.Logging.dll
Microsoft.IdentityModel.Protocols.OpenIdConnect.dll
Microsoft.IdentityModel.Protocols.dll
Microsoft.IdentityModel.Tokens.dll
Microsoft.OpenApi.dll
Microsoft.SqlServer.Server.dll
SkiaSharp.dll
System.ClientModel.dll
System.Configuration.ConfigurationManager.dll
System.IO.Hashing.dll
System.IdentityModel.Tokens.Jwt.dll
System.Memory.Data.dll
System.Security.Cryptography.Pkcs.dll
System.Security.Cryptography.ProtectedData.dll
```

Satélites `<idioma>/Microsoft.Data.SqlClient.resources.dll`: cs, de, es, fr, it,
ja, ko, pl, pt-BR, ru, tr, zh-Hans, zh-Hant.

SHA256:

- API: `ce174814be49d2c202e77753858c333bf816e7bed3be3d5024e0f40f90e8185c`
- Skia: `1b0eabbe6738818a2e9e58bc09fb7032dfabbd5e93f65eb4f604d5000fc4b3cd`
- SNI: `7e37c5bba3da06a955c122e3515b2980e2f1b8732ec0297f0a7e77e79b4de331`
- MSAL: `060ff9a4d78ed94498618b0b5255f0cc17693cd4a436a23de759dfc79daed21d`

## Mapa público/privado e gates

Público: bundle, origem HTTPS, rotas `/api/v1`, fallback SWA, nomes de settings,
inventário/hashes e versões. Privado: conexão runtime SQL, mapa JWT, credenciais R2,
token ARM e payload de App Settings, mantidos fora de Git/logs/artefatos.
Conexão de manutenção nunca integra o runtime/pacote.

Ver `app/backend/operacao/README.md` para uso seguro e limitações. O scanner oficial
e a inspeção por padrões não são prova exaustiva de ausência de todo segredo.
O configurador precisa de conexão runtime previamente qualificada pela manutenção;
não demonstra grants, privacidade efetiva de bucket ou ausência de corrida com Portal.

Próximo passo humano: validação manual deste bloco. Qualificação Windows real,
IIS/F1, SWA, CORS entre origens publicadas e demais gates remotos continuam pendentes.
Nenhum F7-01–05 ou homologação foi declarado atendido.
