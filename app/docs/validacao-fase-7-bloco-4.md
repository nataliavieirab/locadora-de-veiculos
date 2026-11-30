# Evidências — F7, bloco 4 — 30/11/2026

> **Atualização de critérios em 30/11/2026:** retirada a qualificação Windows
> separada. O resultado original abaixo é histórico. A adequação de 4.5 está em
> `validacao-fase-7-pendencias-3.2-4.5.md`; não há teste Windows aprovado por essa revisão.

**Resultado: implementação local das tarefas 4.1–4.4 e 4.6; 4.5 parcialmente
verificada, mantida aberta por faltar qualificação real Windows.**
Não houve Actions, Azure, SQL remoto, publicação, homologação ou autorização de
uso real. DT-35/37; F7-PU-04/07/09/10. Tarefa 3.2 e demais blocos preservados.

## Escopo e autorização

- Preflight aprovado (SQL local saudável), aviso de alterações preexistentes.
  Branch preexistente `feat/fase-7-homologacao-publicacao`.
- Retomada lida; snapshot bloco 4 aprovado, **17/36** inicial, janela 4.1–4.6.
  OpenSpec reconhecido, `prototype-first`, planejamento completo, Apply pronto;
  isenção de protótipo, sem mudança visual.
- Via `question`, solicitante autorizou somente a exceção de entradas YAML em
  `.github/workflows/`. Nenhum dispatch/segredo/recurso remoto foi autorizado.
- Modelo `openai/gpt-6.1-sol`, variante não exposta; sem troca.
  PRD/TDD e trabalho anterior não editados.

## Entregas verificadas

- **4.1:** backend somente manual, qualificação Windows sem SQL/secrets/OIDC,
  publish/inspeção/ZIP e hash, job remoto dependente de sucesso, main, confirmação
  humana dos gates e variável externa de liberação. Serialização sem cancelamento
  da execução em andamento.
- **4.2:** firewall temporário individual global IPv4, nome com run/attempt/UUID,
  GET de ausência antes de PUT, diário sincronizado antes de escrita, conferência
  de `/32` e cleanup somente da própria regra; falha conserva diário.
  Provas controladas de descoberta inválida, sucesso, colisão, PUT incerto,
  interrupção, leitura/cleanup negados, regra alterada e diário alheio.
- **4.3:** OIDC no job remoto, manutenção separada, cleanup obrigatório `always`,
  configuração/deploy condicionados ao sucesso; mesmo ZIP/hash transferido,
  conexão runtime em memória a partir da mesma fonte usada pela manutenção,
  nenhum payload em logs. Resumo sanitizado de falha/estado parcial e health finito.
  Testes estruturais/controlados, não execução real da ordem remota.
- **4.4:** frontend manual main com Node 24.21.0, `npm ci`, build público e inspeção
  antes de token SWA. Upload exclusivamente `dist/frontend/browser`, sem build/API
  implícitos ou previews. API de evidência backend exige mesmo SHA e steps da última
  execução efetivamente publicados/health aprovados; só qualificação não libera.
- **4.6:** roteiro `app/docs/operacao-publicacao.md`: gates, RBAC/escopos restritos,
  allowlist/saídas, secrets por nome, primeira publicação, estado parcial, cleanup
  manual e rollback compatível. Publicação permanece bloqueada.

## Comandos e resultados reais

1. `scripts/preflight.sh` → aprovado, um aviso do working tree preexistente,
   sem `--subir`.
2. `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 4 --snapshot`
   → aprovado. Snapshot em `.tmp/apply-bloco/`.
3. `openspec status --change fase-7-homologacao-publicacao --json` e
   `openspec instructions apply --change fase-7-homologacao-publicacao --json`
   → projeto reconhecido, estado ready.
4. `python3 -m unittest discover -s app/backend/operacao -p 'test_firewall_temporario.py' -v`
   → **7/7 aprovados**, transporte controlado, nenhuma rede.
5. `python3 -m unittest discover -s app/backend/operacao -p 'test_publicacao_bloco4.py' -v`
   → primeira execução falhou no import por caminho incorreto do próprio teste;
   após corrigir `parents[3]` para `parents[2]`, **12/12 aprovados**. Não houve
   reexecução de teste verde sem alteração. Testes do bloco 3 não repetidos.
6. `ast.parse` dos sete arquivos Python novos → sintaxe válida. Parser
   `System.Management.Automation.Language.Parser::ParseFile` do novo
   `empacotar-windows.ps1` → sintaxe válida; nenhum script Windows executado.
   PyYAML disponível validou os dois YAML nos testes. `bash -n` dos trechos `run`
   dos jobs Bash → válido, sem executar seus comandos.
7. Conferência estrutural por Python: manifests e lockfiles npm frontend/E2E
   coincidentes; **6 lockfiles NuGet** com pins diretos compatíveis com versões
   centrais e hashes presentes. Não valida conteúdo baixado nem substitui restore
   locked-mode remoto. Diff de `Directory.Packages.props`, `package-lock.json`
   frontend/E2E e `global.json` vazio; sem instalação/upgrade.
8. `scripts/verificar.sh --segredos` → aprovado, logs
   `.tmp/verificacao/20261130-085207-45906/`. Scanner oficial tem cobertura limitada
   de padrões/arquivos rastreados; não é auditoria exaustiva dos arquivos novos.
   Nenhuma credencial real foi usada em scripts/testes/documentação.
9. `git diff --check` → aprovado.
10. `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 4 --conferir`
    → aprovado, **22/36**, nenhum checkbox alterado fora do bloco.

O subagente `explorador` localizou contratos somente em leitura. O `verificador`
recusou comandos Python/PowerShell por restrição própria a preflight/verificar;
**nenhum teste foi executado por ele**. Os comandos acima foram executados pelo
agente principal; não alegar revisão independente.

## Limitações e pendências

- **4.5 aberta:** ambiente Linux, sem Windows real disponível nesta sessão e sem
  autorização de dispatch. `actionlint` ausente; nenhuma ferramenta instalada.
  Sintaxe/YAML e testes estruturais não comprovam validação do servidor Actions,
  resolução das tags das actions ou execução no runner.
- **3.2 continua aberta**, sem alterar checkbox de outro bloco. Pacote Windows
  não foi recompilado nem executado aqui; testes verdes anteriores preservados.
- OIDC/RBAC, descoberta pública/propagação real, firewall/cleanup Azure,
  manutenção/grants contidos, App Settings/deploy/health, SWA e custos/cotas não
  foram executados/qualificados. Interrupção/perda do runner pode impedir cleanup.
- Nenhum build backend/frontend, SQL local adicional, E2E ou suíte ampla executado.
  Nenhum F7-01–05, aceite humano ou v1 declarados concluídos.
- Trabalho local sem commit, push, PR ou merge. Próximo passo: validação manual.
  Qualificação Windows ou outro bloco apenas em sessão nova, após autorização
  explícita; esta sessão não libera continuação.
