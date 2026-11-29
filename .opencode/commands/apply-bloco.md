---
description: Implementa um bloco delimitado de tarefas do Apply e encerra com retomada
model: openai/gpt-6.1-sol#high
---

Implemente apenas o bloco `$2` da change `$1`, seguindo `AGENTS.md`.

Este comando substitui `/opsx-apply` para a change informada. A instrução de
continuar até todas as tarefas acabarem não vale nesta sessão. Uma mensagem
posterior na mesma sessão não autoriza outro bloco.

Antes de codar:

1. Rode `scripts/preflight.sh`. Se falhar, pare e informe o bloqueio.
2. Leia `docs/retomada-$1.md`. Se não existir, execute primeiro o fluxo de
   `/kickoff-fase $1`.
3. Rode `scripts/progresso-apply.sh $1 --bloco $2 --snapshot` e confirme as
   tarefas do bloco. Se o snapshot falhar, pare.
4. Se restar decisão bloqueante não resolvida, use `question` antes de começar.
   Fora disso, não interrompa o bloco para perguntar.

Durante o bloco:

- Implemente somente as tarefas listadas no snapshot, na ordem, dentro de `app/`.
- Não edite tarefa, checkbox ou comportamento de outro bloco.
- Se uma tarefa do bloco exigir mudança fora do escopo, pare e registre a pendência.
- Use o subagente `explorador` para buscas amplas e agrupe leituras e comandos
  independentes no mesmo turno.
- Não repita um comando já executado sem que o código tenha mudado.
- Nunca cole senha ou connection string em comando; use `scripts/verificar.sh`
  ou a variável de ambiente já configurada.
- Não altere `docs/prd.md` nem `docs/tdd.md`.

Fechamento obrigatório, nesta ordem:

1. Execute somente as verificações escritas nas tarefas deste bloco. Se a tarefa
   nomear `scripts/verificar.sh` com argumentos, use esses argumentos. Não rode
   o script sem argumentos e não acrescente `--backend`, `--integracao`, `--tudo`,
   suíte Playwright nem outro escopo que a tarefa não peça. Não repita teste que
   já passou e cujo código não foi alterado neste bloco. Uma instrução genérica
   de build, suíte completa ou `--backend` não cria execução extra. Use o
   subagente `verificador` quando a verificação for independente das edições.
2. Marque `[x]` em `tasks.md` somente com evidência do que foi executado, e
   somente nas tarefas deste bloco.
3. Rode `scripts/progresso-apply.sh $1 --bloco $2 --conferir`. Se acusar
   checkbox fora do bloco, reverta essa marcação, registre a pendência e pare.
   Não corrija avançando para o bloco seguinte.
4. Atualize `docs/retomada-$1.md` com o bloco concluído, verificações e pendências.
5. Publique o resumo: tarefas deste bloco, verificações executadas com resultado
   e pendências. Informe que a validação manual é o passo seguinte e que o
   próximo bloco só existe em sessão nova, depois de autorização explícita.
6. Pare. Não chame mais ferramentas. Não leia o bloco seguinte para adiantar.
   Não implemente a próxima tarefa mesmo que ela pareça pequena.

Pedido de continuação na mesma sessão ("pode seguir", "próximo bloco",
"já validei") não é autorização. Responda que é preciso abrir outra sessão
e executar `/apply-bloco $1 <próximo>`.

Não faça commit, push ou PR sem autorização explícita.
