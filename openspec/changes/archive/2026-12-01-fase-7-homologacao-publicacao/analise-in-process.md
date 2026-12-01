# Processamento in-process — decisão F7 e histórico da exploração

## Estado posterior ao Apply local — 30/11/2026

Planejamento integral aprovado posteriormente; blocos 1–4 implementados/verificados
localmente, inclusive adequação de 3.2/4.5, **24/36 tarefas**. SQL contido, rede,
empacotamento, acionamento manual, admissão e prazo cooperativo de 15 s estão
decididos no design. Os registros datados abaixo descrevem as revisões documentais
anteriores, não pendências atuais de design nem ausência de implementação.
Evidências em `app/docs/validacao-fase-7-bloco-*.md`,
`app/docs/validacao-fase-7-pendencias-3.2-4.5.md` e na retomada da fase.
Publicação/homologação e prova real das fotos permanecem em 5.6/6.4;
nenhuma execução Windows ou operação remota é presumida.

## Revisão vigente de verificação — 30/11/2026

Por pedido explícito e confirmação via `question`, retirada a qualificação Windows separada como pré-requisito do deploy. O carregamento real e o saneamento JPEG/PNG serão demonstrados na aplicação publicada em 5.6; negativos, limites e privacidade serão homologados em 6.4 antes do aceite F7. A solicitante aceita descobrir incompatibilidades somente após deploy. Não executar remoção deliberada de nativos ou crash/OOM no serviço publicado. Inspeção estática e regressões locais permanecem; não equivalem a teste Windows aprovado. Esta revisão supera a exigência separada dos registros anteriores, preservados como histórico. Workflows e documentação operacional ainda precisam ser adequados em 3.2/4.5; nenhuma execução ou adaptação de código foi feita nesta revisão.

## Registro vigente — revisão documental aprovada em 29/11/2026

A solicitante escolheu **SkiaSharp sozinho dentro da API**, sem TurboJPEG, executável filho ou mecanismo adicional de isolamento, e aceitou a menor rigorosidade JPEG e o risco de falha nativa/pressão de memória afetar a API. Confirmou via `question` a revisão de cada artefato, os limites preservados e a revisão dos testes planejados. Esta decisão supera as recomendações e pendências da exploração histórica abaixo; não equivale à aprovação integral da Change ou autorização de implementação.

### Garantias preservadas

- JPEG/PNG estáticos, assinatura/MIME coerentes, entrada/saída de 5 MiB, corpo multipart com até 64 KiB adicionais e dimensões positivas até 16 milhões de pixels, verificadas antes dos buffers de pixels.
- Decode com resultado bem-sucedido, orientação EXIF correta e reencode sem metadados/nome original. Rejeitar formato inválido, animação e falhas detectadas nas verificações básicas; não servir os bytes de origem.
- Uma vaga por processo da API sem fila, adquirida após autorização e antes da leitura integral do multipart. Na rodada de design, a solicitante aprovou 15 s cooperativos para leitura/saneamento, ligados à requisição, com descarte antes de preparar/enviar ao storage após cancelamento observado. Liberação somente quando o trabalho real terminar, sem promessa de interrupção em 15 s reais.
- R2 privado, API como único acesso autenticado, isolamento por empresa/sessão, ETag/aluguel aberto, ativação transacional, preservação da foto anterior, resultado parcial/incerto e recuperação durável.
- Retenção mínima de 30 dias desde remoção, proteção de ativos/histórico, posse/ack PUT e retries existentes. Falha de armazenamento continua restrita à fotografia.

### Garantias explicitamente retiradas

- Validação JPEG integral estrita com TurboJPEG/STOPONWARNING: não se promete rejeitar toda corrupção que o Skia não sinaliza.
- Processo/ambiente separado do host, cgroup ou Job Object; o codec compartilhará o processo e a memória da API, inclusive a fronteira de risco dos segredos presentes no host.
- Orçamento independente de 256 MiB, interrupção preemptiva em 10 segundos, encerramento de árvore e recuperação de temporários do filho.
- Garantia de sobreviver a falha nativa fatal ou pressão de memória mantendo as demais rotas disponíveis. Cancelamento, semáforo, limite do GC e monitoramento não oferecem equivalência.

Não criar parser JPEG integral alternativo, watchdog, worker permanente, fila, serviço externo ou ajuste de GC para reconstruir essas garantias. “SkiaSharp sozinho” retira a dependência TurboJPEG separada da aplicação; SkiaSharp continua tendo código nativo e seus próprios assets.

### Revisões e fronteira de implementação

- `proposal.md`: simplificação explícita, capacidade `frota/fotos-privadas` modificada e perda de garantias declarada.
- `docs/tdd.md`: DT-29/31, §5.5, §7.2 e riscos; PRD e decisões de armazenamento/consistência preservados.
- Delta `specs/frota/fotos-privadas/spec.md`: blocos MODIFIED completos F5-FT-02/08, inclusive ocupado, cancelamento e distinção entre erro recuperável e fatal.
- Delta `specs/operacao/publicacao/spec.md`: F7-PU-06 reconciliado com fotos; rodada de design registra também SQL contido, firewall delimitado e publicação manual, incluindo F7-PU-09/10.
- `design.md` e `tasks.md`: planejamento redigido para revisão; cinco escolhas confirmadas via `question`, sem aprovação integral da Change ou autorização de Apply. SQL contido, firewall delimitado, pacote framework-dependent e workflows manuais não alteram as garantias preservadas de armazenamento.
- Código, dependências, scripts, testes executáveis, migrations, specs principais, archive F5 e repositório da Júlia **não alterados**. Implementação atual continua Linux/filho/TurboJPEG até Apply futuro autorizado. Não declarar funcionalidade Windows pronta por esta documentação.

### Plano delimitado de testes futuros — não são tasks nem testes executados

1. **Preservar e adaptar o harness:** cobertura de `PngPreservaTransparenciaESemMetadadosOuNomeOriginal`, `JpegAplicaTodasOrientacoesERemoveExif`, `DimensoesSaoLimitadasAntesDeAlocarETetoDeEntradaEhIndependente` e `ReencodeQueUltrapassaCincoMiBNaoEhRedimensionadoOuAtivado`, sem exigir Linux/cgroup. Preservar 5 MiB/16 milhões de pixels e testes HTTP do envelope.
2. **Reconciliar a integridade:** em `RejeitaVazioFormatoMimeCorrompidoTruncadoAnimacaoECRC`, manter os negativos básicos e do decoder; a expectativa de rejeição rigorosa do JPEG sem scan com EOI preservado deixa de ser gate obrigatório de DT-31. Preservar a amostra e registrar seu comportamento na versão qualificada; aceite pelo Skia não é prova de integridade integral. Qualquer aceite ainda exige reencode e todos os limites.
3. **Substituir provas do mecanismo retirado:** `FalhaDeIsolamentoNaoIniciaDecodeELiberaSlot`, `SupervisorMataExcessoDeMemoriaEArvorePorPrazoSemHerdarCredenciais` e provas de handshake/ambiente/temporários do filho deixam de integrar a verificação do alvo F7. Não removê-las nesta revisão documental nem apagar seus resultados históricos.
4. **Adaptar concorrência/cancelamento:** substituir a obrigação de matar o filho de `OcupadoNaoEnfileiraECancelamentoEncerraFilhoELiberaSlot` por ocupado sem fila, cancelamento nas fronteiras cooperativas, ausência de ativação após cancelamento observado e vaga retida até término real. Não validar a nova arquitetura com promessa de tempo fixo ou teste verde de processo que nem foi encerrado.
5. **Manter regressão do resto:** SQL real, HTTP/ETag, sessão e empresas A/B, storage/R2 privado, retenção, concorrência, resultado incerto, compensação e recuperação. Não reproduzir a compensação mais limitada da Júlia nem alterar endpoints/UI/regras para simplificar o codec.
6. **Verificação na aplicação publicada (revisada em 30/11/2026):** inspecionar pacote/arquitetura estaticamente e comprovar carregamento real, JPEG/PNG saneados, negativos e limites em 5.6/6.4. Não exigir execução Windows separada nem ensaio deliberado de nativo ausente no serviço; risco de descobrir incompatibilidades após deploy aceito. Não executar crash/OOM deliberado na API publicada, novo benchmark extenso ou nova infraestrutura por esta revisão.

Nenhum teste ou ensaio acima foi executado naquela revisão documental. A discussão posterior de design confirmou admissão antes do multipart e 15 s cooperativos (DT-38); implementação e provas locais estão nos registros de Apply referenciados no início.

### Pendências remanescentes

Fotos: a escolha in-process/Skia sem TurboJPEG e os riscos estão decididos; não reabrir a alternativa de filho por iniciativa do agente. Admissão/prazo, acesso SQL, rede, empacotamento e acionamento foram posteriormente definidos no design e materializados nos blocos 1–4. Permanecem gates operacionais, publicação e homologação, com autorizações próprias; o Apply local e a preparação do PR não os substituem.

---

## Histórico da exploração — não é o alvo vigente

O texto a seguir conserva o raciocínio anterior à decisão. Suas expressões “sem escolha”, “se mantido”, “antes de adotar”, “recomendação” e “ainda aberto” descrevem aquela etapa, não novas exigências. A recomendação inicial de filho e a hipótese de manter TurboJPEG foram superadas pela escolha registrada acima.

## Estado

Em 29/11/2026, via `question`, a solicitante escolheu **“Explorar in-process”**. Isso autoriza aprofundar o planejamento, não adotar a alternativa, mudar F5-FT-08, executar ensaio ou implementar. A recomendação inicial de filho Windows não foi aprovada. Windows / win-x64 permanece confirmado.

## O que simplificaria

- O saneamento poderia implementar a porta atual `IProcessadorImagem` dentro da API. Não seriam necessários o executável filho, handshake, supervisão e limpeza do processo por upload.
- Nativos Windows de SkiaSharp poderiam acompanhar o processo que hospeda a API, selecionados por RID. A disponibilidade dos assets está documentada; carregamento no App Service não foi testado.
- R2, SQL, tenant, catálogo, ETag, retenção e recuperação durável podem permanecer separados do saneamento. A simplificação do codec não exige copiar a recuperação mais limitada da LocaCar.
- Continuar sem GPU/GDI/System.Drawing. Não há motivo identificado para trocar SkiaSharp por outra biblioteca nesta exploração.

São benefícios de desenho, não medições de tamanho, desempenho ou estabilidade.

## Garantias que podem permanecer, sujeitas a testes Windows

- JPEG/PNG estáticos, assinatura e MIME coerentes, dimensões positivas, arquivo e saída de 5 MiB, corpo adicional de 64 KiB e limite de 16 milhões de pixels.
- Parser de integridade existente, rejeição de animação, oito orientações EXIF, conversão sRGB e reencode sem metadata.
- Validação JPEG integral estrita antes do Skia. A falha histórica de Skia com JPEG corrompido não desaparece por hospedar no Windows.
- Vaga única por instância, sem fila; rejeição de ocupado; verificações de cancelamento antes/depois das etapas e descarte determinístico dos recursos.
- Validação no servidor antes de ativar objeto; preservação da foto anterior; sucesso parcial/resultado incerto explícitos; armazenamento privado pela API.

O loader TurboJPEG atual usa artefato/hash Linux. Se mantido, exigirá biblioteca Windows x64 de procedência, hash e licença qualificados. Não basta renomear `.so` para `.dll`. Se removido, será necessária decisão adicional sobre integridade e regressão do corpus que motivou DT-31.

## Garantias que in-process puro não preserva

### Tempo de 10 segundos

`CancelAfter` sinaliza cancelamento. A chamada síncrona nativa de decode/encode não recebe um mecanismo externo de interrupção segura nesse desenho. Verificar o token depois descarta resultado atrasado, mas não impõe prazo máximo de execução.

Retornar 503 enquanto uma Task continua decodificando também não encerra o trabalho. Liberar o semáforo antes de seu término permitiria acumular decodes “abandonados”. Mantê-lo retido preserva concorrência, mas um decode preso pode bloquear fotos indefinidamente até reciclar a API.

### Memória de 256 MiB

Limitar pixels e bytes reduz a entrada controlada, mas não impõe orçamento total aos buffers nativos e temporários. Um limite do GC não é teto de toda a memória nativa do processo.

Um Job Object aplicado à própria API limitaria também sessão, SQL e requisições comuns: não separa a falha do codec. A quota global F1 também não oferece esse isolamento. Monitorar consumo depois da alocação é detecção, não uma barreira equivalente à atual.

### Falha do codec e segredos do host

O codec passa a compartilhar processo, espaço de memória e destino de falha com a API que contém credenciais SQL/R2/JWT. Exceção gerenciada controlada não cobre toda falha nativa nem garante recuperação de corrupção de memória. Não há evidência de exploração no projeto; trata-se de mudança da fronteira de risco.

Logo, in-process **não pode ser descrito como implementação equivalente** de DT-29/F5-FT-08. Aceitá-lo requer revisar explicitamente promessa de isolamento, teto e encerramento, avaliar RNF-01/03 e discutir se o nível de proteção ainda atende ao PRD.

## Alternativas para discussão

### A. In-process com risco explicitamente aceito

Vantagem: menor complexidade operacional e de pacote. Manter saneamento estrito, vaga sem fila, descarte, observabilidade sem segredos e prazo cooperativo. Desvantagem: admite impacto do codec na API e não entrega teto/preempção equivalentes.

Exige delta completo F5-FT-08, revisão DT-29, revisão de testes e aceite explícito do risco; avaliar PRD se a proteção resultante contrariar seus requisitos. Sem esses passos, não é opção liberada para Apply.

### B. Filho Windows com limites próprios

Vantagem: mantém separação de falhas e pode preservar as garantias atuais com Job Object. Desvantagem: mais código de supervisão/nativos, limites do sandbox e qualificação ainda pendentes. Não é sandbox geral de segurança apenas por ser outro processo.

É a recomendação técnica conservadora inicial, não decisão tomada. Se o F1 não permitir as garantias, parar; não trocar o destino Windows nem pagar automaticamente.

### C. In-process como fallback do filho

Não recomendado: falha do isolamento levaria justamente ao caminho menos protegido, contrariando a spec atual. Não planejar fallback automático. Executar filho “sem limites” tampouco equivale a B.

Serviço externo de processamento não está autorizado e traria nova fronteira de dados/custo; não é alternativa adotada para resolver a F7 por antecipação.

## Evidências necessárias antes de adotar A

1. Decisão humana sobre a perda de isolamento/teto/encerramento e revisão rastreável dos requisitos afetados; benchmark não substitui essa aprovação.
2. Corpus Windows de válidos e negativos existentes, incluindo JPEG que passou indevidamente no Skia, truncamento, MIME, APNG, dimensões e saída excedidas, EXIF e metadados.
3. Exercitar concorrência, cancelamento em cada fronteira e requisição encerrada; demonstrar que o slot só é liberado após término real e que não há fila/execução órfã.
4. Medir recursos e latência com API e dependências concorrentes no runtime-alvo; registrar observado, sem transformar resultado de corpus em limite universal ou SLO.
5. Provar carregamento de DLLs x64 e falha controlada por nativo ausente, sem fallback global; inspeção de pacote/licenças.
6. Ensaiar reinício e falha parcial sem perder catálogo, retenção, posse ou recuperação R2; validar também consultas/locações sem dependência de foto.

Nenhuma dessas provas foi executada nesta sessão. Obtenção de nativos, ensaios, recursos e alterações dependerão de autorização própria.

## Recomendação após a exploração estática

Não copiar o saneador da Júlia como está: ele muda saída, prazo, orientação e validação JPEG, além da fronteira de processo. Se a preferência continuar sendo in-process, discutir primeiro a aceitação explícita das garantias que ele não preserva; manter TurboJPEG estrito é uma decisão separada de “executar dentro da API”.

SQL, gatilhos de deploy, rede e modo de empacotamento também continuam abertos. Por isso design definitivo e tarefas executáveis não devem ser fechados por suposição.
