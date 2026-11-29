import { randomUUID } from 'node:crypto';
import { expect, test, type APIRequestContext, type Locator, type Page } from '@playwright/test';
import { datetimeLocalSaoPaulo, transporteRetornoPrevisto } from '../../frontend/src/app/shared/horario-sao-paulo';

const mensagemCredencial = 'Não foi possível entrar. Verifique os dados e tente de novo.';

test.describe.configure({ mode: 'serial' });
// A jornada inclui dois contextos, cinco larguras e recargas reais; o trace
// registrou 26 s só no primeiro goto. Preservar os limites das asserções.
test.setTimeout(180_000);

test('registro, login, logout, recarga e duas empresas nas duas origens', async ({ browser, request }) => {
  const sufixo = Date.now().toString(36);
  const senha = 'abcdefgh';
  const usuarioA = `empresa${sufixo}a`;
  const usuarioB = `empresa${sufixo}b`;

  const contextoA = await browser.newContext();
  const contextoB = await browser.newContext();
  const paginaA = await contextoA.newPage();
  const paginaB = await contextoB.newPage();
  await paginaA.setViewportSize({ width: 1440, height: 900 });
  await paginaB.setViewportSize({ width: 390, height: 844 });

  await registrar(paginaA, usuarioA, `${usuarioA}@exemplo.com`, senha);
  await esperarLoginGenerico(paginaA, `ninguem${sufixo}`, 'errada12');

  const loginA = paginaA.waitForResponse((resposta) => resposta.url().includes('/api/v1/session/login'));
  await entrar(paginaA, usuarioA, senha);
  const respostaA = await loginA;
  expect(new URL(paginaA.url()).origin).toBe('http://localhost:4200');
  expect(new URL(respostaA.url()).origin).toBe('http://127.0.0.1:5285');
  expect(respostaA.headers()['access-control-allow-origin']).toBe('http://localhost:4200');
  expect(respostaA.headers()['access-control-allow-credentials']).toBeUndefined();
  const sessaoA = await respostaA.json();
  const empresaA = sessaoA.empresaId as string;
  await esperarPainel(paginaA, ['0', '0', '0']);
  await armazenamentoSemToken(paginaA);
  await prepararPainel(request, sessaoA.accessToken);
  // Os três destinos são operados por teclado na superfície real, sem contratar/devolver por intenção.
  await paginaA.locator('main').getByRole('link', { name: 'Nova locação', exact: true }).focus();
  await paginaA.keyboard.press('Enter');
  await expect(paginaA).toHaveURL(/\/alugueis\/nova$/);
  await voltarAoPainel(paginaA);
  await esperarPainel(paginaA, ['1', '1', '2']);
  const regiao = paginaA.locator('main [role="region"][tabindex="0"][aria-label="Locações em aberto"]');
  await regiao.focus();
  await expect(regiao).toBeFocused();
  await expect(regiao.getByRole('table')).toContainText('FIC1P01');
  await expect(regiao.getByRole('table')).toContainText('Condutor sintético painel');
  await expect(regiao.getByRole('table')).toContainText('Livre');
  await expect(regiao.getByRole('table')).toContainText('Valor não final');
  await expect(paginaA.locator('.locacoes-rodape')).toContainText('Exibindo 1 de 1 em aberto');
  for (const largura of [1440, 1100, 768, 390, 320]) {
    await paginaA.setViewportSize({ width: largura, height: 900 });
    await inspecionarPainel(paginaA);
  }
  await paginaA.setViewportSize({ width: 1440, height: 900 });
  for (const nome of ['Ver todas as locações', 'Registrar devolução', 'Ver devoluções']) {
    await paginaA.locator('main').getByRole('link', { name: nome, exact: true }).focus();
    await paginaA.keyboard.press('Enter');
    await expect(paginaA).toHaveURL(nome === 'Ver todas as locações' ? /\/alugueis$/ : /\/alugueis\?estado=EmAberto$/);
    if (nome !== 'Ver todas as locações')
      await expect(paginaA.getByLabel('Estado', { exact: true })).toHaveValue('EmAberto');
    await voltarAoPainel(paginaA);
    await esperarPainel(paginaA, ['1', '1', '2']);
  }

  await registrar(paginaB, usuarioB, `${usuarioB}@exemplo.com`, senha);
  const loginB = paginaB.waitForResponse(resposta => resposta.url().includes('/api/v1/session/login'));
  await entrar(paginaB, usuarioB, senha);
  const empresaB = (await (await loginB).json()).empresaId as string;
  await esperarPainel(paginaB, ['0', '0', '0']);
  await expect(paginaB.locator('main')).toContainText('Nenhuma locação em aberto.');
  await expect(paginaB.locator('main')).not.toContainText('FIC1P01');
  await inspecionarPainel(paginaB);
  expect(empresaA).not.toBe(empresaB);
  expect(empresaA).not.toBe('');

  const abaNova = await contextoA.newPage();
  await abaNova.goto('/painel');
  await expect(abaNova).toHaveURL(/\/entrar/);
  await esperarPainel(paginaA, ['1', '1', '2']);

  const conta = paginaA.getByRole('button', { name: `${usuarioA}, Administrador`, exact: true });
  await conta.press('ArrowDown');
  await expect(conta).toHaveAttribute('aria-expanded', 'true');
  await expect(paginaA.getByRole('button', { name: 'Sair da conta', exact: true })).toBeFocused();
  await paginaA.keyboard.press('Enter');
  await expect(paginaA).toHaveURL(/\/entrar/);
  await paginaA.reload();
  await expect(paginaA).toHaveURL(/\/entrar/);
  await esperarPainel(paginaB, ['0', '0', '0']);

  await paginaB.reload();
  await expect(paginaB).toHaveURL(/\/entrar/);

  await contextoA.close();
  await contextoB.close();
});

async function esperarPainel(pagina: Page, totais: string[]): Promise<void> {
  await expect(pagina.getByRole('heading', { name: 'Visão geral', exact: true })).toBeVisible();
  await expect(pagina.getByRole('region', { name: 'Indicadores', exact: true }).locator('.numero')).toHaveText(totais);
  await expect(pagina.locator('main [role="alert"]')).toHaveCount(0);
}

async function voltarAoPainel(pagina: Page): Promise<void> {
  if (pagina.viewportSize()!.width < 768)
    await pagina.getByRole('button', { name: 'Abrir menu', exact: true }).click();
  await pagina.locator('.sidebar').getByRole('link', { name: 'Visão geral', exact: true }).focus();
  await pagina.keyboard.press('Enter');
  await expect(pagina).toHaveURL(/\/painel$/);
}

async function inspecionarPainel(pagina: Page): Promise<void> {
  const medidas = await pagina.locator('main').evaluate(main => {
    const cabecalho = main.querySelector('.cabecalho-pagina')!.getBoundingClientRect();
    const breadcrumb = main.querySelector('.breadcrumb')!.getBoundingClientRect();
    const titulo = main.querySelector('.cabecalho-titulo')!.getBoundingClientRect();
    const descricao = main.querySelector('.cabecalho-descricao')!.getBoundingClientRect();
    const icone = main.querySelector('.icone-titulo')!;
    return {
      largura: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth,
      respiro: main.querySelector('.indicadores')!.getBoundingClientRect().top - cabecalho.bottom,
      breadcrumb: titulo.top - breadcrumb.bottom, descricao: descricao.top - titulo.bottom,
      intervaloIcone: getComputedStyle(main.querySelector('.cabecalho-titulo')!).gap,
      icone: { largura: icone.getBoundingClientRect().width, altura: icone.getBoundingClientRect().height, cor: getComputedStyle(icone).color },
    };
  });
  expect(medidas.overflow).toBe(false);
  expect(medidas.respiro).toBe(medidas.largura < 768 ? 32 : 40);
  expect(medidas.breadcrumb).toBe(16);
  expect(medidas.descricao).toBe(8);
  expect(medidas.intervaloIcone).toBe('16px');
  expect(medidas.icone).toEqual({ largura: 32, altura: 32, cor: 'rgb(184, 202, 189)' });
  await test.info().attach(`painel-${medidas.largura}-${await pagina.locator('.numero').first().innerText()}`, {
    body: await pagina.screenshot({ fullPage: true }), contentType: 'image/png',
  });
  test.info().annotations.push({ type: 'geometria-painel', description: JSON.stringify(medidas) });
}

async function prepararPainel(request: APIRequestContext, token: string): Promise<void> {
  const api = 'http://127.0.0.1:5285/api/v1';
  const headers = { Authorization: `Bearer ${token}` };
  async function criar(rota: string, data: unknown) {
    const resposta = await request.post(`${api}/${rota}`, { headers, data });
    expect(resposta.status()).toBe(201);
    return resposta.json();
  }
  const grupo = await criar('grupos', { nome: 'Grupo sintético painel' });
  const plano = await criar('planos', {
    grupoId: grupo.id, modalidade: 'Livre', precoDiario: '100.00',
    precoKm: null, franquiaDiariaKm: null, precoKmExcedente: null,
  });
  const frota = [];
  for (const placa of ['FIC1P01', 'FIC2P02']) {
    frota.push(await criar('veiculos', {
      placa, grupoId: grupo.id, marca: 'Marca sintética', modelo: 'Modelo sintético',
      cor: 'Azul', combustivel: 'Gasolina', capacidadeLitros: '50.000', ano: 2026,
    }));
  }
  const cliente = await criar('clientes', {
    tipo: 'PF', nome: 'Cliente sintético painel', cpf: '52998224725', rg: 'RG-sintetico',
    cnh: 'CNH-sintetica', telefone: '11900001842', email: null,
    endereco: { estado: 'SP', cidade: 'São Paulo', bairro: 'Centro', rua: 'Rua sintética', numero: '10' },
  });
  const condutor = await criar('condutores', {
    clienteId: cliente.id, proprioCliente: true, nome: 'Condutor sintético painel', cpf: '52998224725',
    cnh: 'CNH-sintetica', validadeCnh: '2035-12-31', telefone: '11900001842', email: 'painel@example.invalid',
  });
  const contratado = await request.post(`${api}/alugueis`, {
    headers: { ...headers, 'Idempotency-Key': randomUUID() },
    data: {
      clienteId: cliente.id, condutorId: condutor.id, veiculoId: frota[0].id, planoId: plano.id,
      retornoPrevisto: transporteRetornoPrevisto(datetimeLocalSaoPaulo(new Date(Date.now() + 47 * 3_600_000).toISOString())),
      hodometroInicial: 100,
      taxasServicoIds: [], seguros: [],
    },
  });
  expect(contratado.status()).toBe(201);
}

async function registrar(pagina: Page, usuario: string, email: string, senha: string): Promise<void> {
  await pagina.goto('/registrar');
  await anexarAcesso(pagina, 'registro');
  await preencher(pagina.locator('#usuario'), usuario);
  await preencher(pagina.locator('#email'), email);
  await preencher(pagina.locator('#senha'), senha);
  await pagina.getByRole('button', { name: 'Cadastrar' }).click();
  await expect(pagina).toHaveURL(/\/entrar/);
  await expect(pagina.getByText('Conta criada. Entre com seu usuário e senha.')).toBeVisible();
}

async function entrar(pagina: Page, usuario: string, senha: string): Promise<void> {
  await pagina.goto('/entrar');
  await anexarAcesso(pagina, 'login');
  await preencher(pagina.locator('#usuario'), usuario);
  await preencher(pagina.locator('#senha'), senha);
  await pagina.getByRole('button', { name: 'Entrar' }).click();
  await expect(pagina).toHaveURL(/\/painel/);
}

async function anexarAcesso(pagina: Page, tela: string): Promise<void> {
  const tamanho = pagina.viewportSize()!;
  await expect(pagina.locator('main.form .conteudo')).toBeVisible();
  await expect(pagina).toHaveTitle('Vértice');
  await expect(pagina.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon-vertice.svg');
  await expect(pagina.locator('link[rel="icon"]')).toHaveAttribute('type', 'image/svg+xml');
  const editorial = pagina.locator('app-editorial-acesso');
  const logo = editorial.locator('img.marca');
  await expect(logo).toHaveCount(1);
  await expect(logo).toHaveAttribute('src', '/logo-vertice.svg');
  await expect(logo).toHaveAttribute('alt', 'Vértice — Gestão de locadoras');
  await expect(editorial.locator('.marca-sub')).toHaveCount(0);
  expect(await logo.evaluate(async el => {
    const imagem = el as HTMLImageElement;
    await imagem.decode();
    return { natural: [imagem.naturalWidth, imagem.naturalHeight], tab: imagem.tabIndex, acao: !!imagem.closest('a,button,[tabindex]') };
  })).toEqual({ natural: [168, 45], tab: -1, acao: false });
  if (tamanho.width >= 768) {
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAccessibleName('Vértice — Gestão de locadoras');
    await expect(editorial.getByRole('img')).toHaveCount(1);
    await expect(logo).toHaveCSS('object-fit', 'contain');
  } else {
    await expect(editorial).toBeHidden();
    await expect(logo).toBeHidden();
  }
  await expect(pagina.locator('main.form img')).toHaveCount(0);
  await expect(pagina.locator('.rodape')).toContainText('Vértice · Gestão de locadoras');
  await test.info().attach(`${tela}-${tamanho.width}x${tamanho.height}`, {
    body: await pagina.screenshot({ fullPage: true, mask: [pagina.locator('#senha')] }),
    contentType: 'image/png',
  });
  const medidas = await pagina.locator('main.form').evaluate(elemento => {
    const descricao = elemento.querySelector('.sub')?.getBoundingClientRect();
    const conteudo = elemento.querySelector('.conteudo')?.getBoundingClientRect();
    const icone = elemento.querySelector('.icone-titulo')?.getBoundingClientRect();
    return {
      descricaoAteConteudo: descricao && conteudo ? conteudo.top - descricao.bottom : null,
      icone: icone ? { largura: icone.width, altura: icone.height } : null,
      larguraDocumento: document.documentElement.scrollWidth,
    };
  });
  test.info().annotations.push({
    type: 'geometria-autenticacao',
    description: JSON.stringify({ tela, ...tamanho, esperado: { descricaoAteConteudo: 32, icone: 32 }, medidas }),
  });
}

async function esperarLoginGenerico(pagina: Page, usuario: string, senha: string): Promise<void> {
  await pagina.goto('/entrar');
  await preencher(pagina.locator('#usuario'), usuario);
  await preencher(pagina.locator('#senha'), senha);
  await pagina.getByRole('button', { name: 'Entrar' }).click();
  const alerta = pagina.locator('#resumo-erro');
  await expect(alerta).toHaveText(mensagemCredencial);
  await expect(alerta).toBeFocused();
  await expect(alerta).not.toContainText(/não existe|nao existe|incorreta/i);
}

async function preencher(campo: Locator, valor: string): Promise<void> {
  await expect(async () => {
    await campo.click();
    await campo.fill('');
    await campo.pressSequentially(valor, { delay: 15 });
    await campo.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)));
    await expect(campo).toHaveValue(valor);
  }).toPass();
}

async function armazenamentoSemToken(pagina: Page): Promise<void> {
  const texto = await pagina.evaluate(async () => {
    const partes = [document.cookie];
    for (let indice = 0; indice < localStorage.length; indice += 1) {
      const chave = localStorage.key(indice) ?? '';
      partes.push(chave, localStorage.getItem(chave) ?? '');
    }
    for (let indice = 0; indice < sessionStorage.length; indice += 1) {
      const chave = sessionStorage.key(indice) ?? '';
      partes.push(chave, sessionStorage.getItem(chave) ?? '');
    }
    if (indexedDB.databases) {
      const bancos = await indexedDB.databases();
      for (const banco of bancos) {
        partes.push(banco.name ?? '');
      }
    }
    return partes.join('\n');
  });
  expect(texto).not.toContain('eyJ');
  expect(texto.trim()).toBe('');
}
