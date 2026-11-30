# F7 — pendências 3.2 e 4.5 — 30/11/2026

Escopo exclusivo autorizado: adequar 3.2/4.5 à revisão de 30/11/2026.
DT-36/37; F7-PU-01/04/06/07/09/10; F5-FT-02/08 e CA-01/03/10/12.
Sem autorização de Actions, Azure/R2, commit, push, PR, merge ou blocos 5/6.

## 3.2 — roteiro reconciliado

- `app/backend/operacao/README.md` mantém inspeção de presença/PE x64 e regressões
  locais; o ensaio Windows existente é opcional, não pré-requisito.
- `app/docs/operacao-publicacao.md` não exige dispatch separado; conserva oferta,
  runtime/worker x64, permissões, gates e autorizações.
- 5.6 comprovará upload/leitura JPEG/PNG saneados na aplicação publicada; 6.4
  homologará negativos, limites e privacidade. As provas de retenção com relógio
  controlado continuam distintas das provas publicadas.
- Risco aceito: descobrir incompatibilidades nativas somente após deploy.
  Falha ou ausência de evidência bloqueia homologação/aceite F7. Sem teste
  destrutivo, nativo removido, crash/OOM ou carga no serviço.
- Resultados e hashes dos blocos anteriores foram preservados como históricos,
  não repetidos nem promovidos a prova Windows. Nenhum teste Windows foi executado.

## 4.5 — implementação e verificações

- `.github/workflows/publicar-backend.yml`: job `qualificar` substituído por
  `empacotar`, removida somente a chamada a `qualificar-windows.ps1`. Permanecem
  runner de empacotamento Windows, SDK fixado, publish locked-mode, inspeção
  estrutural, ZIP/hash, artefatos do mesmo SHA, retenção de um dia e erro por
  artefato ausente. Nenhuma execução separada é necessária antes do deploy.
- Publicação mantém dependência do sucesso de `empacotar`, `main`, inputs booleanos
  fechados por padrão, variável `F7_PUBLICACAO_LIBERADA`, OIDC só no job remoto,
  checkout sem credenciais persistidas e serialização sem cancelamento.
- Conferência SHA256/estrutura após transferência, manutenção separada, firewall
  `/32`, cleanup obrigatório e condições de configuração/deploy não foram relaxados.
  Não há rebuild da API no job remoto.
- Nome do step de deploy e conferidor frontend reconciliados para
  `Publicar exatamente o ZIP inspecionado`. Empacotamento sozinho não libera o
  frontend: continuam exigidos mesmo SHA/main/workflow e etapas reais aprovadas.
- Inspetor e contrato de fotos agora distinguem inspeção estática da prova real
  futura em 5.6/6.4. Ensaio opcional preservado sem execução/remoção de projetos.

### Comandos e resultados efetivos

- `scripts/preflight.sh`: inicialmente falhou porque SQL local estava parado e
  porta fechada. Após autorização via `question`, `scripts/preflight.sh --subir`
  aprovado, SQL saudável, um aviso pelo trabalho preexistente. Sem tentativa e
  erro de Docker; SQL permanece iniciado.
- `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 3 --snapshot`
  delimitou o estado inicial **22/36**. Após apenas 3.2 marcada, `--bloco 3
  --conferir` aprovado em **23/36**; OpenSpec confirmou 3.2 concluída e 4.5 aberta.
  Snapshot do bloco 4 renovado em 23/36 para conferir a segunda tarefa.
- `python3 -m unittest discover -s app/backend/operacao -p
  'test_publicacao_bloco4.py' -v`: **14/14 aprovados**, sem falhas. Contratos do
  workflow, pacote transferido, main/confirmações/OIDC/cleanup, privacidade de
  payloads, health controlado, conferidor frontend e roteiro de fotos publicados.
- `python3 -m unittest discover -s app/backend/operacao -p
  'test_verificar_pacote.py' -v`: **6/6 aprovados**, sem falhas. Estrutura sintética
  aceita e recusas por nativo ausente/x86/assinatura inválida, arquivo privado,
  plataforma/runtime embarcado, configuração IIS e autocontido.
- AST Python dos scripts operacionais e conferidor frontend; PyYAML dos dois
  workflows; `bash -n` dos trechos Bash e `publicar-pacote.sh`; parser
  `System.Management.Automation.Language.Parser::ParseFile` de
  `empacotar-windows.ps1`: **aprovados**, sem executar os scripts remotos.
- `scripts/verificar.sh --segredos`, executado pelo subagente `verificador`:
  **aprovado**, `.tmp/verificacao/20261130-111717-16462/`. O subagente não executou
  `git diff --check` por restrição própria; não alegar essa revisão independente.
- Logs completos dos testes e sintaxe:
  `.tmp/verificacao/f7-pendencias-3.2-4.5/`.
- Conferência estrutural local de manifests/locks: dois pares npm coerentes;
  quatro lockfiles NuGet de `src/` com hashes e pins diretos centrais coerentes.
  Primeira tentativa do verificador auxiliar exigiu incorretamente `contentHash`
  de uma referência `type=Project`; corrigido o verificador para distinguir
  projetos de pacotes e conferência aprovada. Nenhum lockfile alterado, restore,
  download ou instalação feito neste recorte; não é prova do conteúdo remoto.
- `git diff --check`, executado pelo agente principal, e inspeção de espaços
  finais do recorte incluindo arquivos novos: **aprovados**.
- `openspec validate fase-7-homologacao-publicacao --strict`: **aprovado**.
- `scripts/progresso-apply.sh fase-7-homologacao-publicacao --bloco 4 --conferir`:
  **aprovado, 24/36**. OpenSpec Apply confirmou ambas concluídas. Comparação
  adicional com snapshot inicial do bloco 3 confirmou **somente 3.2/4.5**
  alteradas; todos os checkboxes 5.x/6.x continuam abertos.

### Limitações e entrega

`actionlint` não está disponível; nenhuma ferramenta/dependência foi instalada.
Parsing e testes estruturais/controlados não equivalem a validação no servidor
Actions, resolução das tags ou execução do runner. As fixtures PE são sintéticas:
não são DLLs qualificadas nem prova de carregamento real. Pacote não foi
recompilado; resultados anteriores preservados, sem repetir build, frontend,
SQL/E2E ou suítes verdes inalteradas. Scanner oficial não é auditoria exaustiva
dos arquivos novos nem de todos os padrões de segredo.

Sem Actions, Azure/R2, commit/push/PR/merge ou início de 5.x/6.x. Nenhum F7-01–05
ou aceite foi marcado. Próxima entrega: revisar diff completo e arquivos novos
dos blocos 1–4, template e evidências; obter autorizações próprias para
commit/push/PR e, separadamente, merge. Revisão do PR não substitui publicação,
homologação e aceite; a integração não dispara deploy.
