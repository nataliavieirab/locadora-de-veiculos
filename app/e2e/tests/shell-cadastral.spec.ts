import { expect, test, type Page } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const evidencias = path.resolve(__dirname, '../../../.tmp/verificacao/inspecao-bloco-2');

test('shell cadastral protege rotas, navega em desktop/mobile e exige reautenticação após recarga', async ({ page, request }) => {
  test.setTimeout(180_000);
  const usuario = `shelladministradorsintetico${Date.now().toString(36)}`;
  const registro = await request.post('http://127.0.0.1:5285/api/v1/registro', {
    data: { username: usuario, email: `${usuario}@example.invalid`, password: 'abcdefgh' },
  });
  expect(registro.status()).toBe(201);
  const destinos = [
    ['/painel', 'Visão geral', 'Visão geral'],
    ['/alugueis', 'Locações', 'Aluguéis'],
    ['/alugueis?estado=EmAberto', 'Devoluções', 'Aluguéis'],
    ['/alugueis?estado=Concluido', 'Histórico', 'Aluguéis'],
    ['/veiculos', 'Veículos', 'Veículos'],
    ['/grupos-planos?aba=grupos', 'Grupos', 'Grupos e planos'],
    ['/grupos-planos?aba=planos', 'Planos', 'Grupos e planos'],
    ['/clientes?aba=clientes', 'Clientes', 'Clientes'],
    ['/clientes?aba=condutores', 'Condutores', 'Condutores'],
    ['/precos-servicos?aba=taxas', 'Taxas e serviços', 'Preços e serviços'],
    ['/precos-servicos?aba=seguros', 'Seguros', 'Preços e serviços'],
    ['/precos-servicos?aba=combustiveis', 'Combustíveis', 'Preços e serviços'],
  ] as const;
  for (const [rota] of destinos) {
    await page.goto(rota);
    await expect(page).toHaveURL(/\/entrar$/);
  }
  await conferirMetadados(page);
  await page.setViewportSize({ width: 1440, height: 844 });
  await entrar(page, usuario);
  // Medições do DOM real: não usar fixture de layout ou captura que simule o shell.
  for (const largura of [1440, 1280, 1279, 1101, 1100, 1024, 768, 767, 390, 320]) {
    await page.setViewportSize({ width: largura, height: 844 });
    await inspecionarShell(page, usuario, largura < 1280 ? 80 : 280, largura < 1280 ? 56 : 75);
  }

  // Preferência manual da sessão prevalece sobre o breakpoint e não persiste.
  await page.setViewportSize({ width: 1440, height: 844 });
  await page.getByRole('button', { name: 'Recolher navegação', exact: true }).press('Enter');
  await inspecionarShell(page, usuario, 80, 56);
  await page.setViewportSize({ width: 1024, height: 844 });
  await page.getByRole('button', { name: 'Expandir navegação', exact: true }).press('Space');
  await inspecionarShell(page, usuario, 280, 75);
  await page.setViewportSize({ width: 768, height: 480 });
  await inspecionarMarca(page, true);
  await inspecionarShell(page, usuario, 280, 75);
  const alternador = page.getByRole('button', { name: 'Recolher navegação', exact: true });
  await alternador.focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('Space');
  await expect(alternador).toBeFocused();
  await page.setViewportSize({ width: 767, height: 480 });
  await expect(page.getByRole('button', { name: 'Abrir menu', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Abrir menu', exact: true }).press('Enter');
  await page.setViewportSize({ width: 768, height: 480 });
  await expect(alternador).toBeFocused();
  await expect(page.locator('.corpo')).not.toHaveAttribute('inert');
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
  await page.setViewportSize({ width: 1440, height: 844 });
  await inspecionarShell(page, usuario, 280, 75);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const largura of [1024, 320]) {
    await page.setViewportSize({ width: largura, height: 480 });
    await inspecionarShell(page, usuario, 280, 75);
    expect(await page.locator('.shell').evaluate(elemento => getComputedStyle(elemento).transitionDuration)).toBe('0s');
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const largura of [1280, 390]) {
    await page.setViewportSize({ width: largura, height: 844 });
    for (const [rota, nome, titulo] of destinos) {
      const mobile = largura < 768;
      if (mobile) await page.getByRole('button', { name: 'Abrir menu', exact: true }).press('Enter');
      const navegacao = page.locator('.sidebar').getByRole('navigation', { name: 'Navegação cadastral' });
      if (nome === 'Seguros' || nome === 'Combustíveis') {
        const configuracoes = navegacao.getByRole('button', { name: 'Configurações', exact: true });
        if (await configuracoes.getAttribute('aria-expanded') !== 'true') await configuracoes.press('Enter');
      }
      const link = navegacao.getByRole('link', { name: nome, exact: true });
      await expect(link).toBeVisible();
      await link.press('Enter');
      await expect(page).toHaveURL(url => `${url.pathname}${url.search}` === rota);
      await expect(page.getByRole('heading', { name: titulo, exact: true })).toBeVisible();
      // O drawer fechado sai da árvore acessível, mas mantém o estado de rota no DOM.
      await expect(page.locator('.sidebar a[aria-current="page"]')).toHaveText(nome);
      if (mobile) await expect(page.locator('.sidebar')).toBeHidden();
    }
  }
  expect(await page.evaluate(() => ({
    local: localStorage.length, sessao: sessionStorage.length, cookie: document.cookie,
  }))).toEqual({ local: 0, sessao: 0, cookie: '' });
  // Inspeção da convivência com um editor real, sem salvar nem criar cadastro.
  await page.setViewportSize({ width: 1440, height: 480 });
  const nav = page.locator('.sidebar').getByRole('navigation', { name: 'Navegação cadastral' });
  await nav.getByRole('link', { name: 'Grupos', exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Novo grupo', exact: true }).press('Enter');
  const dialogo = page.locator('dialog[open]');
  await expect(dialogo).toBeVisible();
  const campo = dialogo.locator('input').first();
  await campo.fill('Rascunho sintético não gravado');
  await expect(page.locator('#conta-dropdown')).toBeHidden();
  await expect(page.locator('.config-links')).toBeHidden();
  await page.setViewportSize({ width: 767, height: 480 });
  await expect(campo).toBeFocused();
  await expect(campo).toHaveValue('Rascunho sintético não gravado');
  await expect(page.locator('.corpo')).not.toHaveAttribute('inert');
  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page).toHaveURL(/\/entrar$/);
  await entrar(page, usuario);
  await page.getByRole('button', { name: 'Abrir menu', exact: true }).press('Enter');
  await page.locator('.sidebar').getByRole('navigation', { name: 'Navegação cadastral' }).getByRole('link', { name: 'Taxas e serviços', exact: true }).press('Enter');
  await expect(page).toHaveURL(/\/precos-servicos\?aba=taxas$/);
  await expect(page.getByRole('heading', { name: 'Preços e serviços', exact: true })).toBeVisible();
});

async function inspecionarShell(page: Page, usuario: string, lateralEsperada: number, barraEsperada: number): Promise<void> {
  const { width: largura, height: altura } = page.viewportSize()!;
  const mobile = largura < 768;
  const sidebar = page.locator('.sidebar');
  const abrir = page.getByRole('button', { name: 'Abrir menu', exact: true });
  if (mobile) {
    await expect(sidebar).toBeHidden();
    await abrir.press('Enter');
    await expect(sidebar).toHaveAttribute('role', 'dialog');
    await expect(sidebar).toHaveAttribute('aria-modal', 'true');
    await expect(page.locator('.corpo')).toHaveAttribute('inert', '');
    await expect(page.getByRole('button', { name: 'Fechar menu', exact: true })).toBeFocused();
    // Shift+Tab/Tab deve circular na lateral, nunca alcançar o conteúdo inerte.
    await page.keyboard.press('Shift+Tab');
    expect(await sidebar.evaluate(elemento => elemento.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Fechar menu', exact: true })).toBeFocused();
  }
  const lateral = mobile ? Math.min(320, largura - 40) : lateralEsperada;
  const barra = mobile ? 71 : barraEsperada;
  await expect.poll(async () => (await sidebar.boundingBox())?.width).toBe(lateral);
  await expect.poll(async () => (await page.locator('.barra').boundingBox())?.height).toBe(barra);
  const logo = sidebar.locator('.logo');
  await inspecionarMarca(page, mobile || lateralEsperada === 280);
  if (mobile || lateralEsperada === 280) {
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('src', /\.svg$/);
    await expect.poll(async () => (await logo.boundingBox())?.width).toBe(168);
    await expect.poll(async () => (await logo.boundingBox())?.height).toBe(45);
    await expect.poll(() => logo.evaluate(elemento => (elemento as HTMLImageElement).complete && (elemento as HTMLImageElement).naturalWidth > 0)).toBe(true);
  } else {
    await expect(logo).toBeHidden();
    await expect(sidebar.locator('.marca-curta')).toBeVisible();
  }
  await expect(page.locator('.data-curta')).toHaveCSS('display', largura <= 1100 ? 'inline' : 'none');
  await expect(page.locator('.data-extensa')).toHaveCSS('position', largura <= 1100 ? 'absolute' : 'static');

  const navegacao = sidebar.getByRole('navigation', { name: 'Navegação cadastral' });
  const configuracoes = navegacao.getByRole('button', { name: 'Configurações', exact: true });
  await configuracoes.press('ArrowDown');
  await expect(configuracoes).toHaveAttribute('aria-expanded', 'true');
  await expect(navegacao.getByRole('link', { name: 'Seguros', exact: true })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(navegacao.getByRole('link', { name: 'Combustíveis', exact: true })).toBeFocused();
  const config = await sidebar.locator('.config-links').boundingBox();
  expect(config).not.toBeNull();
  expect(config!.x).toBeGreaterThanOrEqual(0);
  expect(config!.x + config!.width).toBeLessThanOrEqual(largura);
  // No modo trilho o flyout deve caber também na altura disponível.
  if (!mobile && lateralEsperada === 80) expect(config!.y + config!.height).toBeLessThanOrEqual(altura);
  await page.keyboard.press('Escape');
  await expect(sidebar.locator('.config-links')).toBeHidden();
  await expect(configuracoes).toBeFocused();

  const geometria = await page.locator('app-shell-cadastral').evaluate(elemento => {
    const caixa = (seletor: string) => {
      const { x, y, width, height } = elemento.querySelector(seletor)!.getBoundingClientRect();
      return { x, y, width, height };
    };
    return {
      sidebar: caixa('.sidebar'), barra: caixa('.barra'), marca: caixa('.marca'),
      alternador: caixa('.alternador'), logo: caixa('.logo'), conta: caixa('.conta-botao'), avatar: caixa('.avatar'),
      larguraDocumento: document.documentElement.scrollWidth, larguraJanela: window.innerWidth,
      navegacao: {
        altura: elemento.querySelector('nav')!.clientHeight,
        conteudo: elemento.querySelector('nav')!.scrollHeight,
        margem: getComputedStyle(elemento.querySelector('nav')!).marginTop,
      },
      headerPadding: getComputedStyle(elemento.querySelector('.barra')!).paddingInline,
      headerGap: getComputedStyle(elemento.querySelector('.barra-contexto')!).gap,
      divisoria: caixa('.divisoria'),
      data: caixa('time'),
    };
  });
  await mkdir(evidencias, { recursive: true });
  await writeFile(path.join(evidencias, `geometria-${largura}x${altura}-${lateral}.json`),
    JSON.stringify({ largura, altura, mobile, geometria }, null, 2));
  test.info().annotations.push({
    type: 'geometria-shell',
    description: JSON.stringify({ largura, altura, mobile, lateralEsperada: lateral, barraEsperada: barra, geometria }),
  });
  expect(geometria.larguraDocumento).toBeLessThanOrEqual(largura);
  expect(geometria.avatar.width).toBe(28);
  expect(geometria.avatar.height).toBe(28);
  expect(geometria.conta.height).toBe(44);
  expect(geometria.conta.width).toBeGreaterThanOrEqual(44);
  expect(geometria.conta.x + geometria.conta.width).toBeLessThanOrEqual(largura);
  if (mobile) expect(geometria.conta.width).toBe(44);
  expect(geometria.marca.height).toBe(mobile || lateral === 280 ? 56 : 84);
  expect(geometria.navegacao.margem).toBe(!mobile && lateral === 280 ? '36px' : '16px');
  expect(geometria.headerPadding).toBe(mobile ? '12px' : '24px');
  expect(geometria.headerGap).toBe(mobile ? '8px' : '16px');
  expect(geometria.divisoria.width).toBe(1);
  expect(geometria.divisoria.height).toBe(24);
  expect(geometria.data.x + geometria.data.width).toBeLessThan(geometria.divisoria.x);
  expect(geometria.divisoria.x).toBeLessThan(geometria.conta.x);
  if (!mobile && lateral === 280) {
    expect(geometria.marca.y + geometria.marca.height - geometria.barra.height).toBe(1);
    expect(geometria.alternador.x - geometria.logo.x - geometria.logo.width).toBeGreaterThan(0);
  }
  if (altura === 480) expect(geometria.navegacao.conteudo).toBeGreaterThan(geometria.navegacao.altura);
  const nomeCaptura = `shell-${largura}x${altura}-${mobile ? 'drawer-aberto' : `lateral-${lateral}`}`;
  if (([1440, 1024, 390].includes(largura) || (largura === 320 && altura === 480))
    && !test.info().attachments.some(anexo => anexo.name === nomeCaptura)) {
    const arquivo = path.join(evidencias, `${nomeCaptura}.png`);
    await page.screenshot({ path: arquivo, fullPage: true });
    await test.info().attach(nomeCaptura, { path: arquivo, contentType: 'image/png' });
  }

  if (mobile) {
    await page.keyboard.press('Escape');
    await expect(sidebar).toBeHidden();
    await expect(abrir).toBeFocused();
    await expect(page.locator('.corpo')).not.toHaveAttribute('inert');
  }
  const conta = page.getByRole('button', { name: `${usuario}, Administrador`, exact: true });
  await conta.press('ArrowDown');
  await expect(conta).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: 'Sair da conta', exact: true })).toBeFocused();
  await expect(page.locator('#conta-dropdown .identidade strong')).toHaveText(usuario);
  const dropdown = await page.locator('#conta-dropdown').boundingBox();
  expect(dropdown!.x).toBeGreaterThanOrEqual(0);
  expect(dropdown!.x + dropdown!.width).toBeLessThanOrEqual(largura);
  expect(dropdown!.y + dropdown!.height).toBeLessThanOrEqual(altura);
  await page.keyboard.press('Escape');
  await expect(page.locator('#conta-dropdown')).toBeHidden();
  await expect(conta).toBeFocused();
}

async function conferirMetadados(page: Page): Promise<void> {
  await expect(page).toHaveTitle('Vértice');
  const favicon = page.locator('link[rel="icon"]');
  await expect(favicon).toHaveCount(1);
  await expect(favicon).toHaveAttribute('href', '/favicon-vertice.svg');
  await expect(favicon).toHaveAttribute('type', 'image/svg+xml');
  const resposta = await page.request.get('/favicon-vertice.svg');
  expect(resposta.ok()).toBe(true);
  expect(resposta.headers()['content-type']).toContain('image/svg+xml');
  // Decodificação do recurso, não prova de pintura da aba na interface do navegador.
  expect(await page.evaluate(async () => {
    const imagem = new Image();
    imagem.src = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!.href;
    await imagem.decode();
    return [imagem.naturalWidth, imagem.naturalHeight];
  })).toEqual([34, 34]);
}

async function inspecionarMarca(page: Page, expandida: boolean): Promise<void> {
  await conferirMetadados(page);
  const sidebar = page.locator('.sidebar');
  const logo = sidebar.locator('.logo');
  const simbolo = sidebar.locator('.marca-curta');
  const visivel = expandida ? logo : simbolo;
  await expect(expandida ? simbolo : logo).toBeHidden();
  await expect(visivel).toBeVisible();
  await expect(visivel).toHaveAccessibleName('Vértice — Gestão de locadoras');
  await expect(visivel).toHaveAttribute('src', expandida ? '/logo-vertice.svg' : '/favicon-vertice.svg');
  await expect.poll(() => visivel.evaluate(el => [el.getBoundingClientRect().width, el.getBoundingClientRect().height]))
    .toEqual(expandida ? [168, 45] : [32, 32]);
  expect(await visivel.evaluate(async el => {
    const imagem = el as HTMLImageElement;
    await imagem.decode();
    return { natural: [imagem.naturalWidth, imagem.naturalHeight], tab: imagem.tabIndex, acao: !!imagem.closest('a,button') };
  })).toEqual({ natural: expandida ? [168, 45] : [34, 34], tab: -1, acao: false });
  await expect(sidebar.getByText('Gestão de locadoras', { exact: true })).toHaveCount(0);
  await expect(sidebar.getByText('vé', { exact: true })).toHaveCount(0);
  await expect(sidebar.getByRole('img', { name: 'Vértice — Gestão de locadoras', exact: true })).toHaveCount(1);
}

async function entrar(page: Page, usuario: string): Promise<void> {
  await page.getByLabel('Usuário', { exact: true }).fill(usuario);
  await page.getByLabel('Senha', { exact: true }).fill('abcdefgh');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
  await expect(page).toHaveURL(/\/painel$/);
}
