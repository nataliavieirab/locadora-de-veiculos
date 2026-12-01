# Design

## Decisão de encerramento reduzido — 01/12/2026

**Aprovada via `question`:** entrega publicada para TCC com cobertura parcial,
sem novas homologações. Esta decisão prevalece sobre os gates de 6.4 e de aceite
integral mencionados no histórico abaixo; não altera arquitetura, código, limites,
autorização, retenção mínima de 30 dias ou proteção de ativos/histórico.

- Base publicada evidenciada: `9b66751e2bd759eab3ab22143721fcb5b0540420`,
  backend `46553970661`, frontend `46554622117`; smoke JPEG/PNG privado
  Windows/R2 de 5.6 preservado. Não é nova consulta ou execução.
- 6.1/6.2/6.4 originais ficam retiradas do escopo de execução restante,
  com resultados parciais e verificações dispensadas conservados em `tasks.md`
  e na consolidação final de `app/docs/validacao-fase-7-bloco-6.md`.
- 6.5 exige matriz fiel, incluindo lacunas; 6.6 exige aceite do recorte TCC.
  Não se afirma ausência de lacunas nem homologação integral de F7-05/CA-01–12.
- Isolamento do harness de fotos permanece patch **local**, já verificado
  anteriormente, não integrado/publicado por esta revisão. Os cinco objetos
  antigos e os demais dados não serão acessados ou alterados.
- Riscos aceitos: negativos/limites de fotos e expurgo/recuperação R2 não
  requalificados na publicação; teclado/auditoria e listagem publicados
  incompletos. Mantêm-se os riscos do codec in-process e os gates de uso real
  do PRD/TDD. Dispensa de ensaio não é garantia de funcionamento.
- Encerrar documentalmente, sincronizar os deltas e arquivar localmente após
  validação. Sem build, novos testes, serviços, operações remotas, commit ou merge.

**Revisão aprovada em 30/11/2026:** qualificação Windows separada deixa de ser gate; fotos serão verificadas na aplicação publicada em 5.6/6.4 antes do aceite F7. Risco aceito: incompatibilidade nativa pode ser descoberta somente após deploy. A revisão é documental, sem execução Windows, autorização operacional ou alteração de workflows. O estado inicial abaixo é histórico; consultar a retomada para implementação posterior.

**Estado:** planejamento completo para revisão, sem aprovação integral da Change ou autorização de Apply. Em 29/11/2026, via `question`, a solicitante aprovou as cinco direções abaixo. Nenhum código, dependência, recurso ou workflow foi criado por este documento.

## Context

Ver `proposal.md` — Why e `referencias.md` para a comparação LocaCar/PDF/Locadora e evidências da F6. A base implementada usa filho Linux/cgroup e TurboJPEG; a simplificação in-process já foi aprovada. O destino continua Windows / `win-x64`, F1 pretendido sujeito à oferta. A interface da F6 permanece; não há tela nova.

Lacunas observadas que este design resolve:
- A composição de fotos ainda registra `ProcessadorImagemIsolado`; controller lê o multipart antes da vaga do processador.
- `app/e2e/playwright.config.ts` e os testes de processamento dependem de caminhos/cgroups Linux. O storage local usa APIs Linux; não é necessário portá-lo para publicar com R2 no Windows.
- A SPA fixa a origem `http://127.0.0.1:5285`; a API usa `Cors:Origem`, não o array da Júlia.
- Não há workflows de deploy nem ferramenta de operação SQL equivalente à referência. O banco/schema e as auditorias diferem dos da LocaCar.
- `GuardaReferenciasFotos` exige `VIEW DEFINITION` no banco para não concluir ausência de referência com metadados invisíveis.
- SDK atual em `app/backend/global.json`: 10.0.112; Node observado: 24.21.0. Não há `.node-version` no frontend nem lockfiles NuGet nos caminhos inspecionados. Não atualizar patches por copiar a Júlia.

## Goals / Non-Goals

**Goals:** pacote simples, privacidade/consistência preservadas, execução manual rastreável e privilégio mínimo com SQL contido. Homologar o contrato revisado e as jornadas existentes, sem prometer isolamento do codec.

**Non-Goals:** novo schema de negócio, nova UI, portabilidade Windows do storage local, TurboJPEG, filho, sandbox substituta, fila/worker, serviços pagos, monitoramento adicional obrigatório, recuperação de conta ou SLO novo. Não garantir ausência de cobrança fora das franquias Azure/R2/GitHub; parar antes de contratar ou alterar oferta.

## Decisions

### D1 — Processamento e upload (DT-29/31/38; F5-FT-02/08)

**Confirmado:** SkiaSharp sozinho dentro da API. Implementação da porta `IProcessadorImagem` em Infrastructure; Domain/Application não recebem SkiaSharp. Remover do alvo executável o projeto filho, protocolo, loader/preparação TurboJPEG e dependências/ensaios exclusivos desse mecanismo, preservando documentação histórica e licenças ainda necessárias. Assets Linux continuam disponíveis para o desenvolvimento/testes locais; assets Windows x64 acompanham a API publicada. Não transformar a API em um projeto exclusivamente `net10.0-windows`.

Autorizar sessão, empresa, veículo, ETag e aluguel aberto antes de consumir o corpo. Em seguida, adquirir uma vaga compartilhada **por processo**, sem fila, antes de ler o multipart. A mesma posse cobre leitura e saneamento, sem segunda aquisição no processador. A composição deve permitir uso da porta fora do HTTP sem contornar o limite. Não adicionar bypass público de vaga.

**Confirmado:** prazo cooperativo total de **15 s para leitura+saneamento**, iniciado após aquisição, ligado a `RequestAborted`. Checar token antes/depois de decode/encode e antes de preparar a pendência. Se vencer dentro do codec, aguardar término real, descartar resultado ao observar cancelamento e só então liberar a vaga. Não deixar Task de processamento abandonada nem anunciar interrupção em 15 s reais. Cancelamento do cliente não exige resposta que a conexão já não pode receber; timeout recuperável com conexão viva usa o erro sanitizado de processamento existente, sem novo contrato visual.

Vaga liberada após processamento real e descarte dos recursos; não mantê-la durante R2/commit. A recuperação durável já existente resolve falhas depois da preparação; não aplicar os 15 s ao ciclo R2 inteiro. Mantêm-se os timeouts atuais do storage e a revalidação na ativação.

Preservar formato/assinatura/MIME, JPEG/PNG estáticos, 5 MiB entrada/saída, envelope de 64 KiB, 16 milhões de pixels antes de pixel buffers, orientação, alpha PNG e reencode sem metadados. Resultado de decode diferente de sucesso é rejeitado. Não criar parser JPEG integral alternativo para recuperar a garantia revogada. Conservar a amostra histórica de corrupção como caracterização, não exigir a antiga rejeição por TurboJPEG.

Alternativas descartadas: fila, Task timeout que libera vaga antes do trabalho, filho/Job Object e mudança de limites para os 65 MiB da LocaCar. Reduzir cópias e descartar buffers são cuidados normais, não orçamento exclusivo de memória. Falha nativa fatal ou pressão de memória pode derrubar toda a API; risco aceito.

### D2 — SQL contido e migrations separadas (DT-34; F7-PU-02/03)

**Confirmado:** principal SQL contido de runtime com senha exclusiva, diferente do principal de manutenção. `ConnectionStrings__Locadora` recebe só a conexão runtime em App Settings; `Encrypt=True` e `TrustServerCertificate=False`. Conexão de migrations existe só no processo de manutenção autorizado. Não usar usuário/credencial do SQL Developer local, `db_owner`, `db_ddladmin` ou DDL no runtime.

Criar em implementação futura uma ferramenta console pequena em `app/backend/operacao/banco-producao/`, reaproveitando Infrastructure/EF Core, sem instalar CLI global. Ela valida destino/ambiente, aplica migrations versionadas existentes, cria o usuário contido se ausente, aplica/valida grants e testa conexão runtime. Não editar migrations já aplicadas nem criar migration de negócio só por mudar autenticação/processador.

Matriz delimitada pelos acessos atuais:
- Leitura/inserção/atualização nas entidades mutáveis realmente usadas: conta Identity, sessões/refresh, cadastros, aluguéis, foto e trabalho de objeto.
- Inserção/leitura dos registros imutáveis necessários: revisões, itens e demonstrativos históricos; não conceder UPDATE/DELETE por conveniência.
- Auditorias: INSERT e leitura de retorno gerado que o EF realmente exija, não leitura indiscriminada dos valores.
- Empresa: registro e leitura/lock usados por `UnidadeTrabalhoEmpresa`; testar `UPDLOCK/HOLDLOCK` com o usuário restrito, concedendo apenas o acesso indispensável ao comando real.
- `VIEW DEFINITION` no banco é necessário à guarda atual de referências de fotos. É visibilidade de metadados, não DDL; conferir consultas `sys.*` sob o runtime. Sem ele, a guarda deve continuar bloqueando DELETE, nunca presumir catálogo vazio.
- Nenhum grant por cópia dos nomes LocaCar, nenhum DELETE físico de contratos/fotos/catálogos, nenhum acesso automático às tabelas Identity de login externo/tokens/claims não usadas pela v1. Permissões e roles efetivas serão testadas, incluindo tentativas DDL e escritas históricas negadas.

Tabela/coluna exata do grant acompanha o mapeamento e os comandos EF atuais, com teste de permissões reais antes de publicar; isso é materialização da matriz, não licença para escolher roles amplas. Falta de grant interrompe a manutenção/validação, não inicia ampliação automática. Grant de auditoria/OUTPUT e lock exigem teste real, não somente revisão de SQL.

Retry de disponibilidade apenas para abrir a conexão de manutenção: até duas reconexões, após 15 e 30 s, para SQL `40613` ou timeout `-2` observado em 5.4. O limite é compartilhado entre os códigos. Cancelamento, outros erros e qualquer falha após a abertura, inclusive no login de runtime, não são repetidos. Falha após commit de manutenção é estado parcial durável. Usuário existente não tem senha trocada silenciosamente; rotação é procedimento manual coordenado, sem registrar valor ou comando sensível. Há risco residual de tracing do CREATE USER no SQL.

Alternativa: identidade gerenciada pode eliminar a senha e não implica serviço pago, mas foi preterida pela simplicidade/semelhança com a referência. OIDC de publicação é outra identidade e não decide autenticação SQL.

### D3 — Rede pública delimitada (DT-35; F7-PU-02/07)

**Confirmado:** SQL público com firewall por IP; sem VNet, NAT, Private Endpoint, túnel ou runner pago.

- Autorizar **todos os IPs de saída atuais** do App Service, não seu IP de entrada. São endereços compartilhados na plataforma, não identidade exclusiva; autenticação SQL continua obrigatória.
- Manutenção por runner: determinar seu IPv4 público efetivo em fonte confiável, validar formato, criar regra SQL `/32` com nome exclusivo da execução e remover em finalização `always`, inclusive se migration/deploy falhar.
- Não habilitar `Allow Azure services` (`0.0.0.0`) nem intervalo internet inteiro como fallback. O IP do runner não é deduzido do nome `ubuntu-latest`; falha de descoberta/propagação impede conexão.
- Ler/verificar regras, nunca remover regras preexistentes não pertencentes à execução. Cleanup falho deixa execução falha e pendência operacional visível; cancelamento/queda do runner pode impedir finalização, exigindo conferência e remoção manual apenas da regra própria. Não prometer limpeza absoluta.
- A identidade OIDC precisa apenas dos direitos de publicação/configuração no app e de ler/criar/remover regras de firewall no servidor SQL alvo. Website Contributor sozinho não basta para firewall. Usar atribuição de escopo e permissões restritos, sem Owner da assinatura e sem acesso SQL de dados por esse motivo.
- Mudança de recurso/plano pode mudar saída do app; inventariar e revisar allowlist antes da próxima execução. Sem IP fixo dedicado pago.

Alternativa “permitir serviços Azure”, usada no PDF, é mais simples, mas mais ampla e foi recusada no planejamento. Regras por IP não substituem TLS, senha mínima/rotação e grants.

### D4 — Pacote Windows framework-dependent (DT-36; F7-PU-01/04)

**Confirmado:** Release, `win-x64`, `--self-contained false`, sem apphost. Manter `web.config` do SDK Web/IIS e os nativos x64 SkiaSharp e SqlClient necessários; conferir PE/arquitetura e carregamento real. Sem runtime embarcado, PDB, configuração Development, secrets, `.native-fotos`, assets de plataforma desnecessários ou executável filho.

Restore deve contemplar o mesmo RID/propriedades de publish antes de `--no-restore`. Criar/versionar lockfiles NuGet aplicáveis no Apply e usar locked-mode depois; não supor que já existem. Manter SDK 10.0.112/global.json e pacotes centrais atuais salvo incompatibilidade comprovada, caso que exige revisão, não atualização de stack por antecipação.

Não exigir runner/dispatch separado para qualificar Windows x64, nem ensaio deliberado de nativo ausente na aplicação publicada. Preservar inspeção estática dos nativos/arquitetura do pacote e regressões locais com SQL real, sem substituí-las por mocks. Comprovar carregamento e saneamento reais por upload/leitura de JPEG e PNG sintéticos na aplicação publicada (5.6), seguido dos limites, negativos e privacidade em 6.4. Registrar versão, ambiente, resultados e limitações; health ou inspeção do pacote não provam funcionamento das fotos. Falha mantém homologação e aceite F7 bloqueados, sem fingir qualificação Windows anterior.

Conferir .NET 10 da plataforma e worker efetivamente 64 bits no gate; não trocar para self-contained/plano pago sem nova decisão se o runtime não estiver disponível. Não assumir que `.dll` do pacote prova processo x64.

### D5 — SPA e configuração (DT-06/17/36)

Manter o contrato atual de `URL_API` como **origem sem `/api/v1`**. Acrescentar substituição pública de build no Apply para produção, sem URL local e sem duplicar prefixo nas chamadas. O interceptor mantém origem exata e caminho `/api/v1/`. Não copiar literalmente o define da LocaCar.

Node **24.21.0**, já observado no ambiente, é compatível com a faixa oficial Angular 22 `^24.15.0`; registrar pin local em `app/` no Apply. Preservar manifests/lockfiles npm atuais e usar `npm ci`, sem upgrade de Angular/TypeScript. Validar o build, não apenas a tabela de compatibilidade.

Saída da aplicação `frontend`: `app/frontend/dist/frontend/browser`, a conferir no pacote produzido. SWA Free recebe só arquivos compilados, sem API vinculada e sem recompilação implícita. Acrescentar `staticwebapp.config.json` no diretório público: fallback para index só de rotas SPA, excluindo `/api` e assets, sem mascarar arquivo ausente. Preservar CSP/segurança existente e conferir compatibilidade com blobs privados, sem inventar política que quebre Angular.

App Settings usam os nomes da Locadora: `Cors__Origem`; JWT emissor/audiência/versão ativa/mapa de chaves; `Fotos__Provedor=R2`, `Fotos__R2__Endpoint`, `Bucket`, `AccessKey`, `SecretKey`, `BucketPrivadoConfirmado`; `ConnectionStrings__Locadora`. Produção não recebe configurações `Fotos:Processador:*`. Preservar configurações existentes ao mesclar, sem imprimir valores nem apagar chaves JWT anteriores na rotação. Só marcar bucket privado após conferência operacional, não por ter escrito `true`.

### D6 — Publicação manual e sem serviço extra (DT-37; F7-PU-07/08)

**Confirmado:** workflows separados backend/frontend, acionados somente por `workflow_dispatch` na `main`, sem push trigger, preview de PR ou deploy automático. Jobs de qualificação/compilação podem executar na feature branch sem acesso a Azure; publicação/migrations/configuração recusam ref diferente de main e só existem no fluxo manual.

Repositório consultado é PUBLIC (`nataliavieirab/locadora-de-veiculos`); usar runners padrão, sem larger runners ou artefatos/logs com segredo. Isso não garante que toda configuração/uso de GitHub/Azure/R2 seja gratuito: conferir condições antes de executar e evitar armazenamento/serviço adicional cobrado.

Backend: compilar/inspecionar pacote antes de tocar banco, sem exigir execução separada dos testes Windows; autenticar via OIDC com federação limitada a repositório/main; abrir regra temporária; migrations/grants/runtime; remover regra e verificar cleanup; mesclar App Settings; publicar mesmo pacote verificado; smoke finito do health e validação posterior de fotos na aplicação publicada. Cleanup também ocorre se etapas anteriores falharem. Concorrência de backend é serializada sem cancelar execução em andamento, evitando migrations sobrepostas.

Frontend: build com URL pública validada, teste/bundle/fallback e upload no SWA via token externo, sem API proxy. Backend deve ter publicação/smoke confirmados no SHA compatível antes da execução frontend. Cada execução registra SHA/pacote e resultado parcial, sem usuário/senha real em artefato.

Nenhum workflow cria infraestrutura automaticamente. Criação manual dos recursos/identidades/grants de controle, inserção de secrets e primeiro dispatch só depois de autorização operacional própria e verificação F7-01. Não usar publish profile/basic auth como atalho. Nunca misturar connection string administrativa nas App Settings ou expor secrets como argumentos/logs/traces.

## Risks / Trade-offs

**Ensaio de 6.4 (F7-PU-06):** somente os hosts protegidos fornecem à retomada as
chaves já registradas pelo protetor ou manifesto. Filtrar no banco antes do TOP
e conferir a chave antes da posse; manter as guardas de transporte do harness.
Não expor o filtro por HTTP ou configuração pública. Testar em catálogo
descartável com transporte controlado; isso não qualifica o deploy atual.

- [Codec compartilha memória/segredos e pode derrubar host] → risco aceito; uma vaga, conteúdo limitado, reencode e descarte; sem vender cancelamento/GC como isolamento.
- [Saturação/cold start/quotas] → F1 não tem SLA/Always On; SQL AutoPause indisponibiliza sessão; health não consulta SQL continuamente. Sem keep-alive, teste de carga ou SLO inventado.
- [Custo fora das franquias] → verificar conta, oferta, tráfego R2/API, logs e Actions antes de criar; Azure SQL `useFreeLimit=true`/`AutoPause`, nunca `BillOverUsage`; não adicionar plano pago se não couber.
- [Senha SQL contida] → segredo só no servidor/manutenção, contas distintas e rotação manual. OIDC não elimina essa senha.
- [Firewall por IP compartilhado/temporário residual] → TLS/grants e inventário; `always` mais conferência manual se runner for interrompido.
- [Metadados SQL invisíveis] → conceder/verificar VIEW DEFINITION mínimo requerido; guarda bloqueia exclusão quando incompleta, sem remover proteção.
- [Storage local Linux não roda em Windows] → não portá-lo por antecipação; testes locais Linux com volume; App Service usa R2 real em gate autorizado.
- [Incompatibilidade Windows descoberta após deploy] → risco explicitamente aceito em 30/11/2026 ao retirar a qualificação separada. Validar fotos em 5.6/6.4; falha impede aceite F7 e exige correção adiante, sem crash/OOM deliberado ou remoção de nativos no serviço publicado.
- [Rollback do codec para binário Linux antigo no Windows] → não utilizá-lo. Correção adiante/desabilitar mutações de fotos preservando catálogo; somente restaurar pacote Windows compatível previamente qualificado, se houver.

## Migration Plan

1. Aprovar integralmente SDD/design/tasks e autorizar bloco de Apply. Implementar e verificar localmente em blocos de até seis tarefas, com retomada ao final; recursos remotos ficam bloqueados.
2. Preparar código/pacotes/workflows sem secrets e PR Ready for review para main, conforme template e gates locais. Registrar que ainda faltam publicação/homologação; merge exige autorização própria. Não sincronizar/arquivar como se a F7 estivesse concluída.
3. Após integração dos workflows e autorização operacional, confirmar oferta real F1 Windows x64/.NET10, SWA Free e SQL gratuito; se inviável, parar antes de criar. Definir nomes/região/origens reais e inventário, sem copiar os da Júlia.
4. Criar/configurar manualmente recursos, SQL contido, federação OIDC/permissões de controle e secrets fora do chat/Git; R2 privado do destino autorizado. Não copiar dados locais/pessoais; dados de homologação sintéticos. Conferir limites e ausência de serviços cobrados.
5. Acionar backend manual na main: pacote compilado/inspecionado, migrations/grants separados, firewall temporário limpo, configuração/deploy/smoke. Não exigir dispatch Windows separado. Estado parcial não autoriza replay cego de migrations.
6. Acionar frontend no SHA compatível; executar smoke entre origens, JWT/sessão, CORS, SQL restrito e foto privada; depois jornadas/negativos.
7. Consolidar evidências F7-01–05 e CA-01–12, obter aceite humano específico. Gates anteriores a uso real do PRD/TDD permanecem separados (retenção de outros dados, recuperação da conta única, adequação de gás, contexto operacional).

Rollback: não editar/voltar migrations com dados ou apagar catálogo/objetos para “limpar”. Manutenção confirma schema antes de nova tentativa. Sem pacote Windows anterior compatível, parar mutações afetadas e corrigir adiante; não anunciar rollback automático nem restauração SQL/R2 que não foi ensaiada.

## Open Questions

A arquitetura das cinco escolhas foi aprovada via `question`; não há alternativa estrutural pendente a ser escolhida pelo implementador. Permanecem materializações operacionais: assinatura/região elegível, nomes/URLs, inventário de saída, atribuições efetivas de acesso e destino R2 autorizado; coletar no gate antes de provisionar, sem pedir valores de segredos no chat.

Ainda dependem da solicitante: revisão final destes artefatos/Change, autorização de cada bloco de implementação, aquisições/configuração de dependências quando aplicáveis, criação/configuração remota, merge, dispatch e aceite de homologação. Nada disso é presumido pela existência deste design.
