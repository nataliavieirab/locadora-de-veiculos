# Preparação de publicação — F7, bloco 3

**Sem autorização remota implícita. Publicação depende das verificações locais e
dos gates operacionais, não de qualificação Windows separada.** Revisão aprovada
em 30/11/2026 (DT-36): a prova real de fotos será feita na aplicação publicada,
antes do aceite F7; aceito o risco de descobrir incompatibilidades após deploy.
Estes scripts não provisionam infraestrutura. DT-06/17/36; F7-PU-01/04/05/06.

## API

Executar a partir de `app/backend`, com SDK do `global.json`:

```sh
bash operacao/publicar-pacote.sh /caminho/absoluto/novo/pacote
```

O destino deve ser novo. Restore usa RID `win-x64`, framework-dependent, sem apphost,
locked-mode e lockfiles dos quatro projetos em `src/`. O perfil `Windows` usa
Release e não incorpora runtime; não baixa packs de runtime/apphost desnecessários.
Os pacotes NuGet já existentes permanecem nas versões centrais atuais.
Não modificar lockfiles para contornar falha de locked-mode.

`verificar-pacote.py` verifica estrutura, configuração IIS e PE x64 de Skia/SNI.
O publish exclui todos os `appsettings*.json`, propriedades de desenvolvimento e
PDB (inclusive símbolos provenientes de pacotes/referências).
Configuração privada é fornecida exclusivamente no servidor. Os defaults públicos
de fuso, moeda e limites continuam no validador; o configurador mantém os níveis
Warning de logs de ASP.NET/SQL, antes fornecidos por appsettings.
Não publicar o diretório backend inteiro, `bin/`, user-secrets, `.env` ou os ensaios.
Validação estrutural não substitui carregamento nativo real nem scanner exaustivo.

## Verificação de fotos no destino publicado — 5.6/6.4

Manter a inspeção de presença/PE x64 de Skia/SNI e as regressões locais já
registradas no bloco 1. SQL real continua obrigatório nas integrações que dependem
dele; nenhum teste SQL é substituído por mock. Inspeção e testes Linux não
comprovam carregamento nativo Windows. Não há execução Windows aprovada até aqui.

Após publicação e autorização operacional próprias, usar apenas dados sintéticos
e chaves R2 novas autorizadas, sem tocar objetos antigos protegidos:

- **5.6:** enviar JPEG e PNG válidos pela API autenticada; ler a foto ativa pela
  mesma empresa, conferir formato e pixels saneados (orientação/alpha quando
  aplicáveis), ausência dos metadados/nome original e preservação dos dados do
  veículo. Registrar SHA, ambiente, casos e resultados reais. Upload/leitura reais,
  não apenas health, demonstram o carregamento do processador no destino.
- **5.6:** conferir negações para anônimo, outra empresa e acesso direto ao R2,
  sem URL pública/assinada ou redirecionamento. Não expor tokens/documentos nas provas.
- **6.4:** homologar formatos/MIME divergentes, inválidos detectados, limites de
  entrada/saída de 5 MiB, envelope de 64 KiB, 16 milhões de pixels e preservação da
  foto anterior nos erros. Distinguir evidência publicada da prova local/harness,
  inclusive relógio controlado da retenção de 30 dias; não esperar prazo real nem
  anunciar falha de provedor a partir de simulação.
- **Aceite:** falha ou prova insuficiente mantém 5.6/6.4 e aceite F7 pendentes.
  Não provocar ausência de nativos, crash/OOM ou carga no serviço publicado.
  Corrigir adiante se houver incompatibilidade; sem rollback Windows validado,
  não restaurar o antigo processador Linux.

## Ensaio Windows sem SQL — opcional, fora do gate

`qualificar-windows.ps1` e seus projetos permanecem disponíveis como diagnóstico
opcional, não são chamados pelo workflow nem exigidos para concluir 3.2/4.5.
Não executá-los por consequência desta documentação. A descrição abaixo explica
o ensaio existente, não um pré-requisito de publicação.

Em ambiente Windows x64 autorizado, PowerShell 7 e SDK 10.0.112:

```powershell
pwsh -File operacao/qualificar-windows.ps1
```

O projeto `tests/Locadora.Processamento.Tests` vincula os testes existentes
`ProcessamentoImagemTests` e `AdmissaoImagemTests`, sem vincular a inicialização
SQL do assembly IntegrationTests. O filtro explícito contém somente essas classes.
São 14 casos descobertos: saneamento real, limites, orientação, cancelamento e
falhas recuperáveis simuladas. Nenhum teste SQL foi substituído ou escondido.
Os lockfiles do projeto e de `ensaios/Fotos.Windows` contemplam o mesmo RID.

Depois dos testes, o script publica uma cópia temporária do ensaio, remove apenas
`libSkiaSharp.dll` dessa cópia e inicia processo novo Windows x64. A fixture PNG
é fixa e não depende de Skia para ser criada; a ausência real deve resultar em
erro sanitizado `Indisponivel`. O temporário próprio é removido na finalização.
As falhas de arquitetura simuladas permanecem nos testes; processo real x64 é
exigido pelo script e pelo ensaio. Não executar binário x86 como substituto.

No Linux somente compilação/descoberta/sintaxe desse ensaio podem ser verificadas;
não emitir aprovação Windows. Este recorte tampouco comprova IIS/F1/R2 ou grants SQL.

## SPA

Node fixado em `app/frontend/.node-version` (**24.21.0**).
Em `app/frontend`, usar `npm ci` somente quando autorizado/necessário; não atualizar
manifests ou dependências para publicar. O build público usa:

```sh
URL_API_PUBLICA=https://api.example.com npm run build
URL_API_PUBLICA=https://api.example.com node scripts/verificar-bundle.mjs
```

O valor é **público**, nunca segredo: origem HTTPS exata sem barra final, caminho,
`/api/v1`, credenciais, query ou fragmento. Usar o destino efetivamente aprovado
na operação; o domínio de exemplo não é destino de publicação.
`npm run build` recusa ausência/valor inválido antes de Angular. Desenvolvimento
com `npm start` mantém a origem local; produção substitui somente o arquivo da origem
e passa o define de build. Serviços acrescentam `/api/v1` uma vez; interceptor
restringe bearer à origem exata e ao caminho `/api/v1/`, sem cookies.

A saída é `dist/frontend/browser`. Publicar só esse diretório já compilado.
`staticwebapp.config.json` contém somente fallback para `/index.html` com exclusões
de `/api`, `/api/*`, assets, media, caminhos iniciados por ponto e arquivos com extensão.
Sem API vinculada, proxy, configuração de autenticação SWA ou override global de 404.
A inspeção é local/estrutural; comportamento efetivo do SWA exige gate publicado.

## Configuração privada App Service

`configurar-app-service.py` requer, **por ambiente**, sem argumentos sensíveis:

- `LOCADORA_CONFIGURACAO_AUTORIZADA`: confirmação `true` somente na operação autorizada.
- `LOCADORA_APP_RESOURCE_ID`: resource id exato de um site App Service, sem slot.
- `LOCADORA_APP_SETTINGS_JSON`: objeto privado de chaves/valores abaixo; não gravar
  em Git, artefatos, logs ou chat.
- `AZURE_ACCESS_TOKEN`: token ARM obtido externamente no fluxo autorizado; o script
  não adquire credenciais nem faz login.

Chaves da aplicação: `ConnectionStrings__Locadora`, `Cors__Origem`,
`Autenticacao__Jwt__Emissor`, `Autenticacao__Jwt__Audiencia`,
`Autenticacao__Jwt__VersaoAtiva`, `Autenticacao__Jwt__Chaves__<versao>`,
`Fotos__Provedor=R2`, `Fotos__R2__Endpoint`, `Fotos__R2__Bucket`,
`Fotos__R2__AccessKey`, `Fotos__R2__SecretKey`,
`Fotos__R2__BucketPrivadoConfirmado`.

O mapa JWT preserva versões anteriores e exige Base64 de 32 bytes/versão ativa
existente. Não remover chaves antigas por rotação implícita. Chaves novas arbitrárias,
configuração do filho e conexão de manutenção são recusadas na entrada.
A mescla preserva settings preexistentes, exceto configuração obsoleta
`Fotos:Processador:*`, e força Production e os níveis de log protetivos.

SQL aceita subconjunto explícito ADO.NET (aliases server/database/user/password,
Encrypt, TrustServerCertificate, Persist Security Info, timeout e MARS), inclusive
valores entre aspas com ponto-e-vírgula e escapes duplicados; opção não reconhecida
ou duplicada bloqueia. Exige endpoint Azure SQL, catálogo não master, credenciais,
TLS obrigatório e certificado validado. **Não prova grants nem distingue administrador
arbitrário de usuário contido pelo nome**: a conexão deve ser exclusivamente runtime,
já verificada pela manutenção separada. Nunca fornecer conexão de manutenção.

A confirmação de bucket privado é declaração do operador após conferência real,
não descoberta automática. O script não acessa SQL nem R2.

ARM usa POST list → mescla validada → PUT → POST de conferência, API 2025-03-01,
payload só em memória e nenhuma resposta/valor impresso. Erros inclusive de transporte
são genéricos; não há retry automático de escrita incerta. Falha após PUT pode ser
estado parcial: conferir no destino autorizado antes de repetir.
Operações de configuração devem ser serializadas externamente: não há CAS/garantia
contra edição concorrente no Portal. A rotina não altera configuração de slots.

Testes sintéticos usam transporte injetado, **sem chamada ARM**:

```sh
python3 -m unittest discover -s app/backend/operacao -p 'test_configurar_app_service.py' -v
```

Ver evidências em `app/docs/validacao-fase-7-bloco-3.md`. Preparação de scripts não
autoriza sua execução remota, publicação, homologação ou uso real.
