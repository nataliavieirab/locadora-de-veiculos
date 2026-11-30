# F7 — bloco 1: processamento de fotos e regressão local

## Escopo e autorização

Change `fase-7-homologacao-publicacao`, tarefas 1.1–1.6; DT-29/31/38,
F5-FT-02/08 revisados e preservação de F5-FT-01/03–07/09–10,
RF-03/06/19 e CA-01/03/10/12. O planejamento integral e somente este bloco
foram aprovados pela solicitante nesta sessão. Sem autorização de recursos
Azure/R2, publicação, dependências adicionais, commit, push, PR ou merge.

## Implementação local

- Infrastructure usa SkiaSharp e assets Linux **4.157.0**, já presentes no cache.
  Restore da solution restrito a `$HOME/.nuget/packages`, sem origem remota,
  pacote novo ou atualização de versão.
- Solution: quatro projetos de aplicação e três de testes. Não referencia o
  executável filho; Infrastructure não compila protocolo por link; integração
  não referencia o filho. `.native-fotos` só permanece no projeto histórico
  desconectado, não nos alvos mantidos.
- Supervisor/testes anteriores preservados em
  `app/backend/ensaios/Fotos.Qualificacao/historico/`, excluídos do build do ensaio.
  Projeto filho, preparação e licenças/documentação históricas não foram apagados.
  Harnesses R2 apenas ajustaram a construção do processador; não foram executados.
  Recuperação, retenção e objetos remotos não foram alterados.
- `IProcessadorImagem` recebe uma função de leitura. O caso de uso autoriza
  primeiro; a implementação adquire vaga estática, sem fila, e só então lê.
  A mesma posse cobre leitura/saneamento; não há segunda aquisição nem bypass
  público do saneador. O stream retornado pela função passa à posse do processador.
- Prazo cooperativo de 15 s ligado à requisição; token antes/depois das operações
  nativas e antes de preparar a pendência. Não há Task de codec abandonada.
  A vaga só é liberada depois do trabalho e descarte reais, antes de storage/commit.
- Entrada/saída de 5 MiB, corpo multipart de 5 MiB + 64 KiB, até 16 milhões
  de pixels antes de buffers, JPEG/PNG estáticos, assinatura/MIME,
  orientação EXIF, sRGB, alpha PNG e reencode sem metadados originais.
- Composition root e E2E não configuram `Fotos:Processador:*` nem consultam cgroup.
  O E2E reutiliza o backend compilado (`--no-build --no-restore`); exige
  `scripts/verificar.sh --backend` antes. Storage local continua Linux.

## Evidências executadas nesta sessão

Ambiente local Linux x64, SDK 10.0.112, Node 24.21.0 e SQL Server real no Docker.

- `scripts/preflight.sh`: falhou inicialmente, SQL parado/porta fechada.
  Após autorização via `question`, `scripts/preflight.sh --subir` iniciou o SQL
  local e passou, com aviso das alterações documentais preexistentes.
- `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 1 --snapshot`:
  0/36, seis tarefas 1.1–1.6.
- `dotnet sln Locadora.slnx list` e inspeção das referências: sete projetos,
  sem filho/protocolo/TurboJPEG/`.native-fotos` na composição atual.
- `scripts/verificar.sh --backend`: build sem avisos/erros, 102 testes de
  domínio e 66 de aplicação aprovados, nenhum ignorado.
  Logs: `.tmp/verificacao/20261129-190633-17261/`.
- `scripts/verificar.sh --integracao --filtro 'FullyQualifiedName~Modulos.Fotos' --sem-build`:
  **73/73 aprovados, zero falhas/ignorados**.
  Logs: `.tmp/verificacao/20261129-190722-18094/`.
  Inclui processamento com nativos Skia Linux reais, alpha/metadados,
  oito orientações, limites de bytes/pixels/saída, negativos de formato/CRC/decoder
  e caracterização da amostra JPEG histórica aceita pelo Skia.
  Inclui admissão sem leitura do multipart ocupado (HTTP), vaga entre instâncias,
  cancelamento da leitura, prazo controlado de 15 s e retenção da vaga durante
  chamada simulada não cooperativa. Teste HTTP comprova descarte após prazo
  sem nova pendência nem I/O de storage, preservando foto/ETag anteriores.
  Os testes determinísticos usam relógio/delegate internos controlados:
  não simulam crash fatal, kill, teto de memória nem qualificação Windows.
  Regressões SQL/HTTP incluem sessão/tenant, ETag/aluguel, resultados parciais
  e incertos, storage local real, retenção de 30 dias e recuperação durável.
- `scripts/verificar.sh --segredos`: aprovado.
  Logs: `.tmp/verificacao/20261129-191045-20101/`.
- `git diff --check`: aprovado no recorte já revisado.
- `scripts/verificar.sh --e2e --grep 'frota sem foto|cadastro com foto|gate CA-01|foto privada|foto:'`:
  **9/9 aprovados em Chromium**. Cadastro com foto em sucesso/falha/resposta
  perdida, gate A/B/anônimo/sessão, foto privada e editor em 1440/390/720 px,
  reconciliação/conflito/indisponibilidade e frota sem foto por teclado.
  Logs: `.tmp/verificacao/20261129-190840-18821/`.

O scanner oficial verifica os padrões implementados de segredo no material
rastreado/diffs; não representa auditoria exaustiva de todo segredo possível.
Os novos fontes/documentos foram revisados sem credenciais reais. SQL e
volume sintéticos locais não constituem prova R2/Windows.

## Garantias retiradas e pendências

Não há TurboJPEG/validação JPEG estrita integral, isolamento do codec, teto
independente de 256 MiB, encerramento forçado em 10 s ou garantia de conter falha
nativa fatal/pressão de memória. Os 15 s não são duração máxima real: a vaga
permanece ocupada até o codec retornar. A amostra histórica sem scan recebe
Success no Skia e é reencodificada; isso caracteriza uma limitação, não integridade.

As verificações automatizadas do bloco passaram; conferência final dos checkboxes
registrada na retomada.
Não foram executados Windows x64, Azure/F1, R2 remoto, publicação ou homologação.
Nenhum gate F7-01–05 foi marcado. Validação manual continua separada de testes
automatizados. Próximo bloco exige sessão nova e autorização explícita.
