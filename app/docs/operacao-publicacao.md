# Operação manual — F7 / bloco 4

DT-35/37; F7-PU-04/07/09/10. **Preparação, não autorização de publicação.**
Os workflows só são reconhecidos em `.github/workflows/`; a exceção para essas
duas entradas foi autorizada via `question`. Scripts e testes permanecem em `app/`.

## Gates e primeira execução

1. Revisar evidências locais dos blocos 1–4. Conforme revisão aprovada em 30/11/2026,
   não exigir qualificação Windows separada ou seu dispatch. Preservar build,
   inspeção de pacote/nativos PE x64 e testes locais. Testes estáticos/Linux não
   provam carregamento real Windows; essa prova fica no smoke/homologação publicados.
   Também faltam confirmação da oferta gratuita Windows F1/.NET10/x64, SWA Free,
   Azure SQL `useFreeLimit=true` / `AutoPause` (nunca `BillOverUsage`), destino R2
   privado e permissões reais. Não provisionar substituto pago.
2. Revisar/integrar os workflows via PR, com autorização própria para commit,
   push, PR e merge. A integração não dispara publicação. O GitHub exige o arquivo
   na branch padrão para habilitar `workflow_dispatch`, mesmo para empacotar
   outra ref. Nenhum dispatch está autorizado por este documento.
3. O job `empacotar` produz e inspeciona a API Release win-x64, ZIP e SHA256,
   sem executar testes do processador, secrets, OIDC, SQL ou Azure. O script recusa
   destino existente; artefatos não contêm manutenção, user-secrets ou configuração.
   Retenção de um dia. Um dispatch apenas de pacote (`publicar=false`) permanece
   possível com autorização, mas **não é necessário antes da publicação**.
4. Registrar execução/SHA/hash e limites da inspeção. Empacotamento em runner
   Windows não comprova processamento de fotos nem IIS/F1. Nenhum teste Windows
   separado foi executado/aprovado por esta revisão.
5. Somente após verificações locais e aprovação operacional, configurar
   `F7_PUBLICACAO_LIBERADA=true`, preparar recursos/identidades/secrets e conferir
   allowlist. Sem essa variável, os jobs remotos ficam bloqueados. Ela é um gate
   operacional administrado pelo responsável, não aprovação automática.
6. Autorizar dispatch backend na **main**, `publicar=true`, `gates_aprovados=true`.
   A mesma execução compila/inspeciona o pacote antes de qualquer job Azure/SQL.
   Falha do empacotamento impede o job remoto inteiro. Não inserir secrets em
   inputs, comandos, issues ou chat. Booleanos de confirmação não substituem
   autorização humana nem comprovação dos gates.
7. Conferir manutenção, cleanup, configuração, deploy e health. Só depois autorizar
   dispatch **Frontend manual**, na main, com `backend_run_id` aprovado e
   `backend_compativel_aprovado=true`. O script consulta a execução e os steps do
   backend: mesmo SHA exato, branch main, workflow/evento esperados, deploy,
   manutenção, cleanup, configuração e health aprovados na última tentativa.
   Empacotamento isolado verde não libera frontend. Uma versão diferente exige
   nova publicação backend compatível; não aceitar SHA arbitrário.
8. Executar smoke/homologação autorizados separadamente. Health é uma única
   consulta `/health` com timeout de 60 s, sem loop/keep-alive ou consulta SQL.
   Pipeline verde não comprova SQL/R2/CORS publicados nem jornadas/aceite da v1.
   Em **5.6**, comprovar upload/leitura de JPEG e PNG saneados no destino real e
   negações de acesso anônimo/A/B/R2; em **6.4**, validar negativos, limites,
   privacidade e recuperação/retenção, distinguindo harness de prova publicada.
   O roteiro está em `../backend/operacao/README.md`. Registrar SHA/ambiente/casos,
   sem segredos. Risco aceito: incompatibilidades podem aparecer somente após deploy.
   Falha ou prova insuficiente impede conclusão de 5.6/6.4 e aceite F7; não provocar
   ausência de nativos, crash/OOM ou carga no serviço publicado.

## Configuração externa por nome

Secrets do GitHub (valores somente no canal seguro):

- `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`: identificação da
  identidade federada, sem client secret ou publish profile.
- `LOCADORA_MANUTENCAO_CONEXAO`: conexão exclusiva da ferramenta de manutenção.
- `LOCADORA_RUNTIME_CONEXAO`: conexão exclusiva do usuário contido de runtime.
  É a mesma fonte da manutenção e de `ConnectionStrings__Locadora`.
- `LOCADORA_APP_SETTINGS_JSON`: settings privados conforme
  `../backend/operacao/README.md`; pode omitir a conexão runtime, injetada em memória
  pela fonte anterior. Conexão divergente é recusada, não sobrescrita silenciosamente.
  Preservação de JWT/configurações segue o configurador existente.
- `LOCADORA_SWA_DEPLOY_TOKEN`: token SWA somente no step final frontend, nunca no build.

Variables públicas: `F7_PUBLICACAO_LIBERADA` (ausente/false até aprovação);
`LOCADORA_SQL_RESOURCE_ID` (servidor, não banco), `LOCADORA_SQL_HOST`,
`LOCADORA_SQL_BANCO`, `LOCADORA_APP_RESOURCE_ID` (site sem slot),
`LOCADORA_APP_NOME`, `LOCADORA_API_ORIGEM` (origem HTTPS, sem `/api/v1`).
Confirmar que servidor/hostname/banco/app/assinatura identificam exatamente os
destinos aprovados. O configurador recusa nome de app divergente do resource ID;
a manutenção valida o destino das duas conexões antes de aplicar migrations.
O token ARM é capturado por subprocesso em memória, sem imprimir ou persistir em
`GITHUB_ENV`. Settings não são passados por argumentos ou artefatos.

OIDC: issuer `https://token.actions.githubusercontent.com`, audience
`api://AzureADTokenExchange`, subject imutável
`repo:nataliavieirab@87043761/locadora-de-veiculos@1463213205:ref:refs/heads/main`.
O repositório usa o [formato padrão com IDs públicos do GitHub][oidc-sub].
Não adicionar environment ao job sem revisar o subject da federação (ele mudaria).
Não federar curingas, PRs ou feature branches. `id-token: write` é exclusivo do
job remoto backend, não do workflow inteiro. Checkout não persiste credenciais.
Frontend usa `actions: read` para conferir a execução e não recebe OIDC.

[oidc-sub]: https://docs.github.com/en/actions/reference/security/oidc#immutable-subject-claims

## RBAC e rede mínimos

- App Service: atribuição restrita ao **site alvo**, não assinatura/resource group.
  `Website Contributor` no site é o papel integrado de publicação a avaliar;
  para papel customizado, materializar somente operações exigidas: leitura do
  site/config, listagem e escrita de App Settings
  (`Microsoft.Web/sites/config/list/action`, `.../config/read`,
  `.../config/write`) e publicação (`Microsoft.Web/sites/publish/action`),
  mais leitura/publicação SCM que a action efetivamente exigir.
  Validar direitos efetivos antes do dispatch; uma negação é bloqueio, não licença
  para conceder Contributor amplo, obter publish profile ou habilitar basic auth.
- SQL: papel customizado no **servidor SQL alvo**, permitindo
  `Microsoft.Sql/servers/firewallRules/read`, `/write` e `/delete`.
  Não conceder Owner, gestão de roles, schema/dados SQL ou controle da assinatura.
  Website Contributor não concede esses direitos. OIDC é plano de controle;
  autenticação/grants de dados são os da manutenção/runtime separados.
- SWA: token de deployment do recurso aprovado, guardado fora do repositório.
  Não vincular API, não configurar preview ou proxy por conveniência.

Inventariar **todos os IPs de saída atuais** do App Service e permitir cada `/32`
no SQL antes da publicação; não confundir com IP de entrada.
Revisar após mudança de plano/recurso. IPs são compartilhados, não identidade:
TLS/credenciais/grants continuam obrigatórios. Nunca criar regra geral de serviços
Azure (`0.0.0.0`) ou intervalo internet inteiro.

O runner descobre IPv4 por HTTPS em `api.ipify.org`, valida IP global individual
e usa ARM público `management.azure.com`. Egress também deve permitir os endpoints
oficiais GitHub/Actions/artifacts, Entra OIDC/login, NuGet/npm para dependências
fixadas e Azure SCM/SWA; não abrir SQL globalmente se a descoberta falhar.
A regra é `locadora-<run_id>-<attempt>-<uuid>` com início=fim.
Antes do PUT verifica ausência; diário público restrito em `runner.temp` é gravado
e sincronizado antes da escrita. Nenhum segredo consta do diário.

## Ordem, falhas e cleanup

Build/inspeção do pacote → conferir SHA256 e estrutura transferidos → compilar manutenção
→ login OIDC → criar/conferir `/32` → esperar 30 s (não prova propagação) →
migrations/grants/login runtime → cleanup `always` e confirmação GET ausente →
mesclar settings → deploy **do mesmo ZIP**, sem reconstruir API → health finito.
Conexão ainda bloqueada após espera falha fechada, sem regra mais ampla.
Backend serializado com `cancel-in-progress=false`; nenhuma migration sobreposta
por esse workflow. GitHub pode substituir uma execução pendente; não cancela a
execução em andamento. Edição paralela pelo Portal exige coordenação externa.

Cleanup é step obrigatório sem `continue-on-error`. Apaga só a regra registrada
do run/attempt atual, após conferir nome e limites iguais ao diário. Se regra
mudou externamente, recusa excluir. Só remove o diário após confirmar ausência.
Falha/403/resposta incerta bloqueiam configuração/deploy e deixam execução falha.
O resumo enumera apenas estados allowlistados e alerta para estado parcial.
Falha posterior não reverte migrations nem repete automaticamente etapas.

Cancelamento, prazo total ou perda do runner podem impedir `always`: não há
garantia absoluta de limpeza. **Cleanup manual:** localizar run/attempt e o nome
exato no diário privado do runner quando disponível ou nas regras do servidor
aprovado; conferir nome completo, `/32`, horário/atividade ARM e propriedade da
execução. Remover e confirmar ausência somente dessa regra, sem apagar por prefixo
genérico ou tocar allowlist do app/regras anteriores. Sem evidência de propriedade,
parar para conferência humana. Registrar pendência até a confirmação real.

Antes de nova tentativa após falha, inspecionar histórico de migrations/schema,
usuário/grants/runtime, firewall, settings e versão do pacote no destino. Não usar
retry do job como recuperação automática.

## Rollback e primeira publicação

Sem pacote Windows anterior qualificado, **não existe rollback binário validado**.
Não restaurar filho/TurboJPEG Linux no Windows. Interromper mutações afetadas
operacionalmente, preservando catálogo/objetos, e corrigir adiante.
Se houver pacote Windows anterior qualificado, verificar compatibilidade com
schema/dados, JWT e frontend antes de restaurá-lo por operação autorizada, com
hash/versão/evidências. Não executar downgrade ou editar migrations aplicadas.
Settings podem ter sido gravadas mesmo quando a confirmação falhou; conferir
antes de repetir PUT. Restauração SQL/R2 não foi ensaiada por este bloco.

## Validação local

Testes locais: `test_firewall_temporario.py`, `test_publicacao_bloco4.py` e
`test_verificar_pacote.py`. Este último usa arquivos/PE sintéticos para testar
recusas do inspetor, não carrega nativos nem substitui integrações SQL.
Transporte controlado, YAML/Python e parser PowerShell não equivalem a execução
GitHub/Azure/Windows. PyYAML já disponível é ferramenta de teste local, não nova
dependência da aplicação; sem instalação nesta sessão. `actionlint` indisponível.
Não repetir testes verdes do bloco 3, build Angular, integrações SQL ou E2E aqui.
Ver resultados da adequação 3.2/4.5 em
`validacao-fase-7-pendencias-3.2-4.5.md`.
Referências consultadas: GitHub Actions workflow syntax/OIDC/concurrency via
Context7; Azure SQL Firewall Rules REST 2023-08-01 e READMEs/metadados oficiais de
`azure/login@v2`, `azure/webapps-deploy@v3`, `Azure/static-web-apps-deploy@v1`.
As actions usam tags oficiais versionadas; resolução/execução remota ainda não
foi verificada. Os logs não devem ser habilitados em modo debug com secrets.
