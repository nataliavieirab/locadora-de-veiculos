# Fundação Vértice

F6-IN-01/05/06/07/08/10, tarefas 1.1–1.6. Estilos em
`src/styles/vertice.css`, importados por `src/styles.css` junto ao Tailwind
4.3.5 existente. Manrope variável 200–800 e OFL em `public/fonts/`;
mesmos bytes do HTML aprovado, SHA-256
`3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6`.
Não há recurso externo em runtime.

## Integração

As classes são anatomias de apresentação, não componentes que criam conteúdo,
regras ou ações. A recomposição dos módulos pertence às suas tarefas posteriores.
Os controles nativos e os contratos acessíveis continuam nos templates.

- `botao` com `botao-primario`, `botao-secundario`, `botao-texto` ou
  `botao-destrutivo`. Preservar `type`, handler, nome e bloqueio nativo.
  `aria-disabled` só estiliza: não substitui `disabled` ou autorização.
- `acao-editar` e `acao-excluir` são opt-in independentes do contêiner.
  Não aplicar por texto, posição ou a ações como Consultar/Ocultar/Configurar.
  Grupo `acoes` ou `acoes-tabela`; taxas usarão `acoes-tabela-sem-quebra`.
- `CampoTextoComponent` usa `campo-texto`, `campo-rotulo`, `campo-controle`,
  `campo-ajuda` e `campo-erro`, sem mudar inputs, validação ou `aria-describedby`.
  Outros campos usam os mesmos estilos nativos; manter label/for e ajuda/erro
  textuais associados. Não substituir select, checkbox, radio ou calendário.
- `aviso`, `estado-erro`, `estado-vazio`, `estado-carregamento`: o template
  determina mensagem, semântica e ação existente. `ResumoErroComponent` conserva
  `role="alert"`, ID e foco programático. Não usar animação contínua de carga.
- `cabecalho-pagina`: limite único até o primeiro conteúdo (40/32 px).
  `breadcrumb`, `cabecalho-linha`, `cabecalho-identidade`, `cabecalho-titulo`,
  `cabecalho-descricao`, `cabecalho-acoes` compõem 16/8/16 px com altura natural.
  Não adicionar margem em wrapper externo ou cabeçalho aninhado.
  Autenticação usa `cabecalho-autenticacao` (32 px), sem importar o ritmo interno
  autenticado; erro global inicia o conteúdo e mantém 28 px até os campos.
- `grade-cards`, `card-entidade`, `card-cabecalho`, `card-identidade`,
  `card-titulo`, `card-corpo`, `card-secao`, `card-rodape` definem anatomia.
  `card-icone`/`card-icone-modalidade`, `card-preco`/`card-preco-subordinado`,
  `card-unidade`, `card-condicao`, `card-meta`, `card-badge` complementam a família.
  `card-nao-configurado` e `card-badge-ausente` acompanham texto explícito de
  ausência, nunca inferido de zero. `card-acao-rodape` e
  `card-primeira-configuracao` só onde já existe a ação.
  Não adicionar badge/modalidade/rodapé artificial, hover de elevação ou cursor
  de clique ao card de leitura.
- `tabela-rolavel`: aplicar a uma região nomeada (`role="region"` com
  `aria-label` ou `aria-labelledby`) e `tabindex="0"`, contendo a tabela nativa
  com caption e cabeçalhos. O foco interno não é recortado. Não ocultar colunas
  nem tornar linhas clicáveis. `paginacao` mantém os controles atuais.
- O container `[role="tablist"]` e suas abas recebem a geometria comum.
  A integração conserva seleção única, associação aba/painel, roving tabindex
  e handlers existentes de setas/Home/End; CSS não implementa teclado.
- Diálogos nativos existentes recebem cor, elevação e movimento progressivo.
  `.left-auto` (já existente) ou `.drawer` identifica a superfície lateral;
  demais diálogos conservam apresentação central. Não alterar `showModal`,
  `close`, Escape, contenção/restituição de foco ou gates.
- `grade-shell` e `disclosure` oferecem transições para a integração posterior
  do shell; não alteram seu estado ou geometria. Disclosure permanece no DOM
  com `hidden`, e não via retenção temporizada de controles focáveis.

## Ícones

Importar individualmente os componentes de `@lucide/angular` 1.77.0.
O padrão usa SVG Lucide, não SVG demonstrativo/base64. Exemplo de título,
mantendo o h1 e seu ID no componente consumidor:

```html
<div class="cabecalho-titulo">
  <svg lucideCarFront class="icone icone-titulo" [size]="32"
    [strokeWidth]="1.7" aria-hidden="true" focusable="false"></svg>
  <h1 id="titulo-existente">Título existente</h1>
</div>
```

Import correspondente: `LucideCarFront`. Equivalentes disponíveis incluem
`LucideLayers` (grupos), `LucideUsers`/`LucideUserRound` (pessoas),
`LucideFileText` (contrato), `LucidePencil`/`LucideTrash2` (ações),
`LucideEye`/`LucideEyeOff` (senha) e `LucideCircleX` (erro, já utilizado).
A caixa do título é 32 px, verde `#B8CABD`; ações usam `icone icone-acao`
(18 px, traço 1,7, currentColor). Preservar tamanhos/traços específicos dos
outros contextos, inclusive chevron de navegação de 20 px/1,75.
Ícone decorativo sempre oculto da árvore acessível e sem foco; botão só de
ícone conserva nome acessível no botão. Foto e ilustração não são ícones.

## Movimento e limites

140 ms de feedback, 180 ms de disclosure, até 220 ms de estrutura.
Foco é imediato. Entrada/saída nativa usa `@starting-style`, `display`/`overlay`
discretos quando suportados; fallback é imediato. Não há timer,
`transitionend`, `animate.leave` ou adiamento de fechamento/foco.
Redução de movimento é global, inclusive autenticação, grade e sobreposições.

Esta fundação não comprova paridade visual das páginas, teclado integrado,
leitor de tela ou suporte real de cada navegador. Essas conferências pertencem
às integrações e ao aceite manual previstos na change.
