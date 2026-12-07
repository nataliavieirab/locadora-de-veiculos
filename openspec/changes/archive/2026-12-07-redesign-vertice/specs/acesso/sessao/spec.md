# Spec Delta

## MODIFIED Requirements

### Requirement: Tokens ficam só na memória da aba
A interface MUST guardar token de acesso e refresh apenas na memória da aba atual. MUST NOT gravá-los em cookie, `localStorage`, `sessionStorage` ou IndexedDB. Recarga e outra aba MUST exigir novo login para acessar a operação protegida. O token MUST ser enviado só para a API configurada.

#### Scenario: Recarga perde a sessão local
- **WHEN** o administrador recarrega uma rota protegida depois de entrar
- **THEN** a interface pede login de novo e não restaura o token
- **WHEN** recarrega `/`
- **THEN** a home pública permanece visível, sem restaurar token, e seu CTA de acesso leva ao login

#### Scenario: Outra aba não herda a sessão
- **WHEN** o administrador abre outra aba no mesmo navegador
- **THEN** essa aba não recebe o token nem o refresh da aba anterior; a operação só pode ser acessada após novo login

#### Scenario: Nada é persistido no navegador
- **WHEN** o login é concluído na interface
- **THEN** cookie, `localStorage`, `sessionStorage` e IndexedDB não contêm o token nem o refresh
