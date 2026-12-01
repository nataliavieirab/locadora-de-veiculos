# F7 — bloco 6 — homologação integrada parcial

**Encerramento reduzido aprovado em 01/12/2026:** ver a seção final
“Encerramento para TCC”. As datas/progressos e pendências nos recortes abaixo
são históricos; nenhuma evidência foi apagada ou transformada em prova nova.

**Versão:** `9b66751e2bd759eab3ab22143721fcb5b0540420`; 01/12/2026 UTC.
**Progresso:** 30/36. Nenhuma tarefa de 6.1–6.6 concluída neste recorte.

## Ambiente e autorização

- **Publicado:** o GitHub confirmou a `main` e os runs manuais bem-sucedidos
  [backend `46553970661`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46553970661)
  e [frontend `46554622117`](https://github.com/nataliavieirab/locadora-de-veiculos/actions/runs/46554622117)
  no SHA acima. O log do frontend confirma o backend usado, o bundle
  `main-ZE5VKTL7.js` e o envio SWA `daf3c2b1-1d23-4cbe-ae25-3cb6d9817ba7`.
  O OneDeploy `a149caae1be74808b51baa3e87df0e87` estava ativo, `status=4`;
  o [SWA de produção](https://yellow-ground-054423910.3.azurestaticapps.net/)
  estava `Ready` e servia o mesmo bundle. Raiz e `/health` responderam HTTP
  200. Depois dos testes, `main`, OneDeploy ativo e bundle continuavam
  os mesmos. `F7_PUBLICACAO_LIBERADA=false` antes e depois.
- **Via `question`:** homologação delimitada com duas novas empresas/contas
  sintéticas e inativação pela API, ocultação de contratos concluídos e
  revogação das sessões. Autorização independente para copiar o `.env`
  local existente, com permissão `0600`, e iniciar o SQL do compose.
  Após o primeiro lote, um único novo par recebeu autorização própria para
  corrigir o formato da data no executor, sem novos uploads.
- **Execução:** Chromium `159.0.8154.6`, dois contextos separados por lote,
  formulários da SPA para registro/login e chamadas diretas à API HTTPS
  a partir da origem publicada. Logs sanitizados da sessão:
  `/tmp/opencode/locadora-f7-bloco6-resultado.jsonl` e
  `/tmp/opencode/locadora-f7-bloco6-resultado-2.jsonl`.

## 6.1 — Acesso, cadastros e teclado (J-01/J-02; CA-01–05 e CA-11)

- **Primeiro lote `33f2656dc9` (02:21:29–02:22:30Z):** registro pela
  SPA `201` em duas empresas; credencial incorreta `401`, erro genérico
  com foco no resumo; login e sessão `200`; sem autenticação persistida
  em `localStorage`/`sessionStorage`. Usuário duplicado `409`.
  Grupos e veículos criados nas duas empresas, com a mesma placa e sem
  foto; cada empresa recebeu `404` para o veículo da outra; B também
  recebeu `404` ao tentar modificar o veículo de A. Acesso anônimo `401`.
  API filtrou a frota pelo grupo. Grupo editado; planos Diário, Controlado
  e Livre, PF, PJ, condutor próprio, taxas fixa/diária e seguros
  independentes cadastrados. Capacidade zero, documentos inválidos e
  taxa negativa retornaram `400`; placa, CPF e CNPJ duplicados na mesma
  empresa e exclusão de grupo/cliente com vínculos retornaram `409`.
- **Lote corrigido `04cc0d9d6a` (02:28:24–02:30:00Z):** confirmou os
  bloqueios de plano de outro grupo (`planoId`) e PJ sem condutor próprio
  vinculado (`condutorId`) com horário válido. Cadastro de condutor sem
  CNH e estimativa com CNH que não cobre o retorno também foram recusados.
  Vínculo PF–PJ foi criado e consultado. Com o aluguel aberto, a API
  recusou edição do veículo, alteração de validade do condutor e edição
  da taxa usada; recusou as exclusões de veículo, condutor, plano usado e
  taxa em uso. Os dois lotes mantiveram os rate limits publicados e não
  buscaram esgotá-los.
- **SPA no segundo lote:** teclado abriu o formulário de grupo, foco
  inicial chegou ao nome, envio inválido exibiu o erro associado, com
  `aria-invalid` e foco no resumo; Escape fechou o diálogo. A verificação
  seguinte de linha da frota expirou. O executor buscou `HOM-1F76`, mas
  o template exibe a placa recebida sem acrescentar hífen; o timeout não
  comprova regressão da frota. Teclado/foco também chegaram aos formulários
  de contratação e devolução; as mutações de negócio ocorreram pela API.
  Agrupamento da frota, passagem completa de teclado até a confirmação e
  inspeção da auditoria publicada ficaram pendentes. Falha parcial de
  exclusão foi exercitada nas integrações locais, não provocada no Azure.

## 6.2 — Contratação, estimativas e concorrência (J-03; CA-06/07)

- **Primeiro lote:** as estimativas e os dois POSTs voltaram `400` antes
  da contratação. O executor enviou `Z`; o contrato exige o offset de
  São Paulo. Os `400` de plano/PJ desse lote também não provam as regras
  de negócio porque usaram esse mesmo formato. Nenhum contrato confirmado.
- **Lote corrigido:** retorno passado recusado no campo `retornoPrevisto`.
  Diário, Controlado e Livre deram duas diárias e R$ 254,00 conhecidos;
  somente Diário e Controlado indicaram quilometragem pendente. Dois POSTs
  simultâneos, com chaves diferentes e o mesmo veículo, deram `201` e
  `409 veiculo_indisponivel`. A lista tinha um único aluguel aberto, o
  veículo saiu dos disponíveis e a empresa B recebeu `404` para o
  contrato. A corrida usou a API do deploy conferido, cuja manutenção
  validou o login/grants do principal SQL contido no bloco 5.
- **Edição publicada:** hodômetro negativo retornou `400` e preservou a
  revisão 1. Após reajustar plano e seguro, a revisão 2 manteve a saída e
  os preços contratados e incluiu a nova taxa de R$ 15,00; estimativa
  R$ 269,00. Sem carga, alteração do relógio do servidor ou SQL direto.
- **Local:** os testes de domínio confirmaram limites de 24 h, 24 h + 1 min
  e mínimo de uma diária, e os exemplos CA-07 de R$ 500/300/200. As
  integrações conferiram projeção da lista e distinção entre estimativa e
  total final. Esses exemplos e a conferência de todos os campos da lista
  não foram reproduzidos na superfície publicada, por isso 6.2 segue aberta.

## 6.3 — Devolução e consistência (J-04; CA-08/09/12)

- **Publicado:** ausência de preço vigente retornou `409
  combustivel_sem_vigencia`; o contrato continuou aberto e com o mesmo
  ETag. Litros negativos retornaram `400` em `litrosRestantes`. As
  tentativas de hodômetro inferior, litros acima da capacidade e retorno
  antes da saída pararam na guarda de combustível sem vigência: não
  demonstraram a regra específica no publicado.
- **Publicado:** após criar vigências de R$ 6 e R$ 7, a devolução usou
  R$ 7/L. Em uma diária e 50 km com plano Livre, o demonstrativo indicou
  R$ 237,00, sem atraso e com caução de R$ 1.000,00 separada. A primeira
  conclusão e o replay com a mesma chave, corpo e ETag retornaram `200`
  com o mesmo demonstrativo; a reconsulta confirmou `Concluido` e o
  veículo reapareceu entre os disponíveis. O replay foi deliberado com
  resposta conhecida, não uma falha ou resposta perdida do provedor.
- **Local:** domínio e integrações cobriram os exemplos CA-08 de R$
  334/354, arredondamento, tanque cheio, limites de entrada, taxa diária
  adicional com duração efetiva, vigência, rollback, repetição e
  recuperação de resultado incerto. As injeções locais usaram harness
  com SQL Server real; nenhuma indisponibilidade ou falha de commit do
  Azure SQL foi induzida ou observada.

## 6.4 — Histórico, privacidade e retenção (J-05; CA-10/12)

- **Publicado:** aluguel aberto não pôde ser ocultado (`409`). O
  concluído recusou edição (`409`) e foi ocultado (`204`): consulta
  padrão `404`, consulta explícita de ocultos `200`. O demonstrativo
  permaneceu idêntico após reajustar plano, seguro e combustível e
  inativar o veículo. A inativação da PJ retirou seu vínculo com a PF,
  que permaneceu ativa até a limpeza. Os veículos nasceram sem foto.
- **Publicado no smoke anterior, mesmo SHA:** [5.6](validacao-fase-7-bloco-5.md#56--smoke-da-aplicação-publicada)
  comprovou JPEG/PNG saneados no Windows, acesso restrito pela API,
  `private, no-store`, `nosniff`, negação anônima e entre empresas e
  rejeição do GET S3 sem assinatura. A condição privada do bucket foi
  corroborada pela solicitante no painel. A evidência é histórica e
  específica às chaves sintéticas daquele smoke.
- **Bloqueio dos novos ensaios publicados:** o PUT de foto entra em
  `CasosFotos.AutorizarAsync` e o DELETE em `CasosFotos.RemoverAsync`;
  ambos chamam `RetomadaFotos` antes de validar a operação do veículo.
  A consulta da retomada seleciona até dez trabalhos elegíveis para
  o bucket, sem limitar à empresa do solicitante, e pode remover
  objetos preexistentes. Nenhum upload ou remoção de foto foi enviado
  neste bloco, nem houve acesso direto ao R2. Negativos de formato/MIME
  e limites publicados continuam sem comprovação; o bloco 5 não os
  substitui.
- **Local:** integrações do módulo Fotos cobriram formato, MIME, limites,
  saneamento Skia em Linux, vaga e prazo cooperativo, retenção antes e
  no limite exato de 30 dias com relógio controlado, proteção de ativos e
  de referências históricas, compensação, DELETE incerto e retomada
  após reinício. São provas em SQL/HTTP e armazenamento local ou
  transporte controlado, sem expurgo real em R2 neste bloco.

## 6.5 — Matriz parcial de evidências e lacunas

As referências abaixo usam o SHA do cabeçalho, salvo as provas históricas
explicitamente indicadas. Os cenários acima discriminam os resultados por
ambiente; a matriz ainda contém lacunas e não representa aceite.

- **F7-01/02:** oferta gratuita e runtime/arquitetura no [bloco 5](validacao-fase-7-bloco-5.md);
  SWA Free e Windows F1 x64, HTTPS direto e processamento real das
  fotos no smoke. Versão em serviço reconferida neste bloco.
- **F7-03/04:** Azure SQL gratuito/AutoPause, manutenção separada, login
  contido, pacote, App Settings e firewall: 5.2–5.4 e smoke do
  [bloco 5](validacao-fase-7-bloco-5.md). Negação de DDL, guarda de
  referências e inicialização sem migrations: integração local com
  principal restrito. Disponibilidade do banco não foi forçada nem medida.
- **F7-05:** jornadas exercitadas parcialmente na publicação. **CA-01**:
  registro, login, logout e tenant; fotos no smoke 5.6. **CA-02–05**:
  API dos cadastros, bloqueios e configuração conforme 6.1/6.3/6.4;
  interface e negativos incompletos na publicação. **CA-06/07**:
  corrida, edição e estimativas publicadas; casos exatos e projeções em
  harness local. **CA-08/09**: devolução e replay publicados; limites,
  atraso e falha controlada dependem da combinação de provas locais e
  das lacunas em 6.3. **CA-10/12**: histórico preservado no publicado;
  retenção e expurgo elegível demonstrados localmente, sem prova R2
  neste bloco. **CA-11**: teclado/foco e erros em trechos publicados;
  auditoria e consistência em SQL local; passagem integral de teclado e
  prova publicada não concluídas. Não se estabeleceu SLO ou prazo novo.
- **Riscos e gates:** seguem os riscos aceitos do Skia in-process:
  validação JPEG não integral, prazo cooperativo, sem isolamento ou
  teto independente de memória. Uso real ainda depende dos gates do
  PRD/TDD (retenção e privacidade dos demais dados, recuperação da conta
  única, adequação da unidade do gás e contexto operacional). Nenhum
  aceite ou autorização de uso se infere do deploy ou do health.

## Tratamento dos registros e verificações

- `33f2656dc9`: 14 cadastros inativados (`204` e reconsulta `404`).
  `04cc0d9d6a`: 13 cadastros inativados (`204` e reconsulta `404`), um
  contrato ocultado, dois cadastros ativos por regra de negócio: plano
  Livre `3e5d1a06-1379-40e1-8593-abce65e5337c` (`plano_ja_contratado`)
  e grupo `d0980f54-a969-4362-817f-a2a808a14bd8` (`grupo_com_vinculos`).
  As contas `homf733f2656dc9a/b` e `homf704cc0d9d6aa/b`, suas empresas,
  configurações de preços, trilhas e histórico permanecem. As quatro
  sessões foram revogadas (`204`) e os quatro bearers recusados (`401`).
  Nenhuma foto foi criada neste bloco.
- **Local:** preflight inicial saiu `1` por `.env` ausente, SQL parado
  e porta fechada; após preparo autorizado, `scripts/preflight.sh --subir`
  passou. O restore travado pelo cache local passou. `scripts/verificar.sh
  --backend`: build sem erros/avisos, domínio **102/102**, aplicação
  **66/66**, log `.tmp/verificacao/20261130-202239-50135/`.
  `scripts/verificar.sh --integracao --sem-build` com filtro para Acesso,
  Pessoas, FrotaPrecos, Locacoes, Fotos e PermissoesSqlTests: **258/258**,
  zero falhas/ignorados, log `.tmp/verificacao/20261130-202339-51060/`.
  O E2E local não foi executado; o Chromium publicado usou o executor
  temporário descrito acima.

## 6.6 — Decisão humana

Após apresentação dos resultados publicados, das verificações locais e
das lacunas, a solicitante escolheu **Adiar aceite F7** via `question`.
A tarefa 6.6 permanece aberta; não houve aceite da F7 nem autorização
de uso operacional.

## Complemento — tentativa de lote único `bada36294e`

Em 01/12/2026, entre **04:34:51 e 04:35:18 UTC**, o Chromium acionou
`Cadastrar` na SPA para uma conta sintética. A espera de 25 s pela
resposta do `POST /api/v1/registro` expirou. Não foi capturado status
HTTP, ID de empresa/conta ou identificador de requisição. O registro
tem **resultado indeterminado**: não há evidência de criação nem de
rejeição. A correlação disponível é o lote e a janela UTC do executor
(`/tmp/opencode/f7-complemento.jsonl`).

O registro não foi reenviado. O fluxo parou antes do login: nenhuma
sessão foi obtida para revogar, nenhum cadastro de frota, pessoa,
plano ou combustível foi enviado e nenhum contrato foi criado pelo
executor. Não havia IDs confirmados para concluir, ocultar ou inativar.
Não houve operação de foto, acesso ao R2 ou SQL remoto.

Este lote não acrescenta cobertura publicada para agrupamento dos dois
veículos (6.1), contratação por teclado e campos da listagem (6.2),
nem devolução com offset de São Paulo e limites com combustível vigente
(6.3). CA-06–09 e CA-11 permanecem com as evidências parciais anteriores;
sem alteração no progresso de 30/36 ou na decisão de adiar o aceite.

## Complemento 6.4 — isolamento da retomada no harness

- **OpenSpec F7-PU-06:** cenário aprovado via `question` e validado
  com `openspec validate --strict` antes da implementação. Os hosts de
  ensaio passam à retomada a lista exata mantida pelo protetor/manifesto.
  A seleção usa parâmetros, comparação binária e filtro antes do limite
  de dez; lista vazia resulta em zero candidatos. Há nova conferência
  ordinal antes da posse e o storage continua protegido pelo decorador
  e pelo transporte. Sem o serviço de escopo, a retomada mantém a
  seleção normal por destino. Nenhuma alteração de configuração publicada.
- **SQL descartável, worktree local sobre `9b66751` com o patch:** os
  testes puseram 11 trabalhos elegíveis à frente do autorizado, cinco
  retidos da mesma empresa representando objetos antigos e seis de
  outra empresa no mesmo destino. Com uma chave autorizada, só ela
  avançou e gerou DELETE/HEAD no transporte controlado. Com lista
  vazia nenhum trabalho avançou, e não houve chamadas de storage.
  As versões das linhas de foto e trabalho, token e lease externos
  permaneceram iguais. Retomada e retenção: **20/20** via
  `scripts/verificar.sh --integracao --filtro
  'FullyQualifiedName~RetomadaFotosSqlTests|FullyQualifiedName~RetencaoFotosSqlTests'`
  (`.tmp/verificacao/20261130-223521-111118/`), sem falhas ou ignorados.
- **Harness offline:** build sem avisos ou erros. `--validar-protecao`:
  sete destinos/métodos barrados antes do terminal.
  `--validar-retencao`: **134 negações**, três remoções em memória,
  cinco chaves antigas de fixtures protegidas e conferência da lista
  exata do manifesto. Sem SQL, rede ou User Secrets nesses dois modos.
- **Publicado/R2:** a evidência de fotos em Windows/R2 continua sendo a
  do smoke 5.6 no SHA publicado. A configuração em serviço não oferece
  o escopo do harness: PUT/DELETE de foto continuam bloqueados para esta
  homologação. Via `question`, a solicitante optou por manter a prova
  apenas local; nenhum manifesto real foi copiado, nenhum ensaio de
  retenção real executado e nenhum dos cinco objetos antigos foi acessado
  ou alterado. Faltam os negativos/limites no publicado e a prova R2
  de recuperação/retenção sob autorização específica; 6.4 segue aberta.

## Complemento 6.1–6.3 — lote substituto `f1ac53c253`

Autorização própria via `question` após a tentativa anterior sem
resultado. Execução em 01/12/2026, 04:40:40–04:41:04 UTC, no SHA
publicado do cabeçalho. Uma única chamada direta de registro retornou
`201`; login na SPA retornou `200`. Log sanitizado:
`/tmp/opencode/f7-substituto.jsonl`.

- **6.1 — publicado:** dois veículos sem foto, cada um em seu grupo,
  apareceram em duas seções rotuladas, com uma linha por seção, após
  marcar **Agrupar por grupo** pelo teclado. Os cadastros foram feitos
  pela API. Os `traceId` abaixo permitem localizar as respostas de erro,
  mas não equivalem ao identificador interno da trilha de auditoria.
  Ficam abertas a confirmação de cadastro pelo teclado e a consulta
  da trilha publicada; a auditoria transacional permanece comprovada
  pelas integrações locais anteriores.
- **6.2 — publicado:** seleção de cliente, veículo e plano, foco nos
  controles e acionamento de cálculo/confirmação por teclado na SPA.
  O `datetime-local` precisou ser preenchido pelo controle do Playwright,
  então o percurso de data por teclado não está comprovado. Estimativa
  `200` e confirmação `201`, ambas com offset `-03:00`.
  A listagem retornou `200` e trouxe o ID do contrato e o nome do condutor
  quando aberto e quando concluído. O executor parou nos dois estados
  ao esperar quatro dígitos no resumo do CPF, em vez dos dois que
  `ResumoDocumento` especifica. A amostra não foi conservada para
  reavaliar a asserção; os demais campos e o rótulo estimativa/total final
  na tela não chegaram a ser checados. O erro de asserção não identifica
  defeito na aplicação. O contrato foi ocultado e a sessão revogada;
  não houve nova execução.
- **6.3 — publicado:** com vigência de gasolina de R$ 6,00/L criada
  antes da contratação, hodômetro final inferior, 51 L em tanque de
  50 L e retorno imediatamente anterior à saída foram recusados
  com `400 cadastro_invalido`, respectivamente nos campos
  `hodometroFinal`, `litrosRestantes` e `retornoReal` (trace IDs
  `40000657-0004-fa00-b63f-84710c7967bb`,
  `40000659-0004-fa00-b63f-84710c7967bb`,
  `4000065b-0004-fa00-b63f-84710c7967bb`). O contrato continuou
  aberto, com ETag idêntico. A prévia válida e a conclusão retornaram
  `200`; o demonstrativo foi de R$ 160,00 com combustível de R$ 6,00/L.
  Junto das provas anteriores de preço vigente, caução, replay,
  histórico e liberação publicada, e das provas locais de atraso,
  cálculo e atomicidade com falha/resultado incerto, isso conclui
  **6.3**. Não houve injeção de falha no Azure.
- **Tratamento:** contrato `60c833d6-0e2d-4c2e-a877-b79c7c60de70`
  ocultado (`204`); condutor, PF, dois veículos e o grupo sem vínculo
  inativados (`204`). Sessão revogada (`204`, reconsulta `401`).
  Permanecem conta/empresa `homf7f1ac53c253c`, preço de combustível,
  trilhas, histórico, plano contratado `4397518c-ca4a-430f-90f1-b0a62019bd0a`
  e grupo vinculado `af81b3af-2a25-4a18-be5d-c6b572d34121`.
  Continua possível o resíduo de conta/empresa do lote `bada36294e`.

## 6.5 — Matriz atualizada; 6.6 ainda pendente

A versão **publicada** é `9b66751e2bd759eab3ab22143721fcb5b0540420`
(SWA Free, App Service Windows F1 x64, Azure SQL). As provas **locais
anteriores** usam a mesma base em Linux; as de **isolamento do harness**
são do worktree com o patch de 6.4. As provas **R2** reais abaixo são
históricas, limitadas ao smoke 5.6. Ver os resultados por ambiente acima
e o [bloco 5](validacao-fase-7-bloco-5.md).

- **F7-01:** oferta e elegibilidade verificadas no bloco 5; worker x64
  configurado e execução real do Skia Windows demonstrada em 5.6.
- **F7-02:** runs manuais no mesmo SHA, SWA Free, Windows F1 e chamada
  direta HTTPS, CORS e rotas verificados em 5.5–5.6.
- **F7-03:** Azure SQL gratuito/AutoPause e manutenção separada, 5.2–5.4;
  inicialização sem migration demonstrada em integração local.
- **F7-04:** pacote, firewall, App Settings, login contido e grants em
  5.3–5.4; negação de DDL e guarda de referências no SQL local.
- **F7-05:** jornadas exercitadas parcialmente. Faltam as verificações
  publicadas de 6.1/6.2/6.4 e a prova de retenção R2 de 6.4.
- **CA-01:** registro, sessão, isolamento e logout publicados; privacidade
  de foto em 5.6 (API Windows, rejeição direta S3 sem assinatura e
  confirmação do painel para `r2.dev`/domínios).
- **CA-02:** PF/PJ, condutor, vínculo e negativos publicados em 6.1.
- **CA-03:** frota sem foto, bloqueios, filtro e agrupamento publicados;
  limites negativos de fotos e retenção real R2 ainda pendentes.
- **CA-04:** grupos/planos, vínculo e bloqueios publicados em 6.1.
- **CA-05:** taxas, seguros, preços, vigência e bloqueios verificados
  nas jornadas publicadas de configuração e devolução.
- **CA-06:** contratação/edição/concorrência publicadas em 6.2;
  duas requisições produziram uma única locação aberta.
- **CA-07:** exemplos exatos/limites e projeção exercitados localmente;
  estimativas publicadas; falta conferir os demais campos e distinguir
  estimativa/total final na listagem publicada.
- **CA-08:** cálculos publicados e exemplos de atraso, arredondamento
  e tanque cheio em testes locais; caução separada demonstrada.
- **CA-09:** negativos com combustível vigente, conclusão e replay
  publicados; rollback e resultado incerto injetados localmente.
- **CA-10:** ocultação, reconsulta e histórico comprovados no publicado;
  ausência dos bytes após expurgo elegível em R2 segue pendente.
- **CA-11:** agrupamento, teclado/foco e erros demonstrados em trechos;
  falta fechar cadastros por teclado e verificar a trilha publicada.
  Os trace IDs de erro não substituem auditoria de alterações.
- **CA-12:** preservação do demonstrativo após mudanças, vigência e
  histórico no publicado; taxa diária adicional e retenção/reposição
  em testes locais. Prova de expurgo com histórico no R2 pendente.

Permanecem os riscos aprovados do codec in-process, os gates de
retenção/privacidade dos demais dados, recuperação da conta, adequação
da unidade do gás e contexto operacional, conforme PRD/TDD. Nenhuma
meta quantitativa nova foi adotada. Como a matriz ainda identifica
lacunas, **6.5 e 6.6 seguem abertas**; o aceite não foi solicitado de novo.

## Encerramento para TCC — revisão de escopo e aceite de 01/12/2026

### Decisão e critérios atuais

A solicitante rejeitou o lote de homologações adicionais e aprovou, via
`question`, **“Aprovar escopo e aceite TCC”** e **“Sincronizar e arquivar”**.
A aprovação cobre proposta, design, F7-PU-06/08, tarefas, PRD/TDD, evidências
e retomada, após explicitação das provas existentes e das lacunas abaixo.
Substitui a decisão anterior de adiar o aceite **somente no recorte acadêmico**.
Não há aceite de homologação integral F7/v1 nem autorização de uso operacional.

6.1/6.2/6.4 originais são **retiradas do escopo restante**, não aprovadas:
os enunciados continuam em `tasks.md`, sem checkbox. Das 36 tarefas originais,
31 tinham conclusão comprovada. O checklist passa a 33 tarefas porque três
saem do escopo; 6.5/6.6 passam a entregas documentais distintas dos critérios
originais. A redução do denominador não representa execução dos testes dispensados.

### Matriz final documental — resultados e lacunas

**Versão/ambientes:** publicação `9b66751e2bd759eab3ab22143721fcb5b0540420`,
App Service Windows F1 x64, SWA Free, Azure SQL e R2 privado no smoke 5.6.
Provas locais anteriores: Linux/SQL Server real, armazenamento local ou
transporte controlado; isolamento do harness: mesma base com patch local.
As fontes são as seções e complementos acima e
[bloco 5](validacao-fase-7-bloco-5.md). Nenhuma fonte foi reexecutada nesta revisão.
“Dispensado” significa somente dispensa do gate desta change para TCC.

- **F7-01 — oferta/compatibilidade:** evidências existentes de 5.1–5.3
  e processamento Windows efetivo em 5.6. Sem nova aferição de cotas/custos.
- **F7-02 — publicação:** runs backend `46553970661` e frontend `46554622117`
  no mesmo SHA; HTTPS/CORS/rotas em 5.5–5.6. Não é nova consulta ao serviço.
- **F7-03 — SQL gratuito/execução:** metadados de AutoPause/gratuidade e
  manutenção separada em 5.2–5.4; ausência de migration no runtime em
  integração local. Não foi induzida suspensão do banco remoto.
- **F7-04 — permissões/pacote/configuração:** deploy e login/grants runtime
  em 5.3–5.4; DDL negado e guarda de referências em SQL local.
  Não se apresenta a negação local como tentativa DDL no Azure.
- **F7-05 — jornadas publicadas:** **parcial**, conforme 6.1–6.4 e
  complementos. Homologação integral não obtida; ensaios restantes
  dispensados do encerramento TCC por F7-PU-08 revisado.
- **CA-01 / J-01 — acesso e tenant:** registro, login, sessão, duplicidade,
  logout e negações A/B publicados em 6.1; fotos privadas em 5.6.
  A cobertura não é uma certificação independente de segurança.
- **CA-02 / J-02 — grupos e planos:** modalidades, edição e bloqueios
  de grupo/plano publicados em 6.1/6.2; provas locais complementares.
  Percurso integral dos cadastros por teclado não concluído, dispensado.
- **CA-03 / J-02 — veículos/fotos:** cadastro sem foto, duplicidade,
  bloqueios, filtro e agrupamento publicados; JPEG/PNG saneados e privados
  em 5.6. Negativos de formato/MIME e limites publicados **não executados
  na F7, dispensados**; provas locais não substituem publicação.
- **CA-04 / J-02 — PF/PJ/condutores:** vínculo, documentos/CNH e bloqueios
  publicados em 6.1; atomicidade com falha em testes locais. Não se induziu
  falha transacional no Azure; não há alegação de prova remota dessa falha.
- **CA-05 / J-02 — taxas/seguros/combustível:** configuração e bloqueios
  publicados em 6.1/6.3; ausência/vigência de preço comprovadas na devolução.
  Cobertura por API não equivale a percurso completo de teclado.
- **CA-06 / J-03 — contratação/edição:** corrida publicada `201`/`409`
  e única locação aberta, preços preservados e novos itens em 6.2.
  Provas existentes preservadas sem nova corrida ou carga.
- **CA-07 / J-03 — estimativa/listagem:** estimativas publicadas; exemplos
  exatos e projeções locais. Campos/rótulos restantes da lista publicada
  e reprodução publicada dos exemplos exatos **não concluídos, dispensados**.
  Asserção incorreta do executor sobre máscara de CPF não é defeito comprovado.
- **CA-08 / J-04 — cálculo:** caução separada, preço vigente e cálculos
  publicados; exemplos exatos, atraso, arredondamento e tanque cheio locais.
  Distinção mantida; 6.3 concluída pelas provas combinadas anteriores.
- **CA-09 / J-04 — devolução consistente:** negativos com combustível
  vigente, conclusão, replay e liberação publicados no complemento substituto;
  rollback/resultado incerto injetados localmente, não falha observada no Azure.
- **CA-10 / J-05 — ocultação/histórico:** bloqueios, ocultação e reconsulta
  publicados em 6.4. Recuperação e ausência de bytes após expurgo elegível
  **não provadas em R2 nesta F7, dispensadas**; retenção local permanece local.
- **CA-11 / J-01–04 — acessibilidade/rastreabilidade:** foco, erros e
  agrupamento por teclado em trechos publicados; auditoria transacional
  em SQL local. Confirmação integral por teclado, data por teclado e consulta
  da trilha publicada **não concluídas, dispensadas**. Trace IDs não são auditoria.
- **CA-12 / J-04–05 — preservação:** demonstrativo e histórico após alterações
  publicados; taxa diária adicional e retenção/reposição locais.
  Recuperação/expurgo R2 com histórico **não executados nesta F7, dispensados**.

Esta matriz corrige o cruzamento de CA-02/CA-04 no resumo histórico anterior:
CA-02 trata grupos/planos; CA-04 trata pessoas/condutores. Não altera as provas.

### Riscos, preservação e limites do aceite

- Sem novos uploads, testes publicados, acesso a R2, banco, Azure ou operações
  remotas após a mudança de estratégia. Os cinco objetos antigos e todos os
  registros existentes permanecem fora do escopo de qualquer alteração.
- O patch local de isolamento da retomada e seus testes preexistentes foram
  preservados, não integrados nem publicados. Não se anuncia o deploy como
  corrigido por haver teste local.
- Permanecem riscos aceitos do codec: JPEG não integralmente validado,
  cancelamento cooperativo, sem isolamento/teto independente de memória.
- Retenção mínima de 30 dias, proteção de ativos e histórico e autorização
  permanecem requisitos do produto. Dispensar ensaio não autoriza apagamento.
- Gates de privacidade/retenção dos demais dados, recuperação da conta única,
  gás e contexto operacional do PRD/TDD continuam necessários antes de uso real.
  Não há SLO, certificação de acessibilidade/segurança ou v1 integral presumidos.

**Critério de conclusão documental:** registrar esta matriz e o aceite restrito,
validar OpenSpec/diff/segredos, sincronizar os dois deltas e arquivar localmente.
Comandos e resultados efetivos constam da retomada; não há novos testes de
aplicação nesta revisão. Sem commit, push, PR, merge ou autorização implícita deles.

**Resultado documental:** 6.5/6.6 revisadas concluídas; checklist 33/33,
sem aprovação das três tarefas retiradas. Validação estrita da change e
das 15 specs principais aprovada; comparação dos doze requisitos sincronizados
confirmada. Arquivo local:
`openspec/changes/archive/2026-12-01-fase-7-homologacao-publicacao/`.
Implementação e publicação preservadas, sem nova homologação integral.
