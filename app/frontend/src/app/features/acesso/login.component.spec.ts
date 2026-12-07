import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { MENSAGEM_CREDENCIAL, URL_API } from '../../core/configuracao';
import { apiInterceptor } from '../../core/api.interceptor';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { LoginComponent } from './login.component';
import { RegistroComponent } from './registro.component';

describe('LoginComponent', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, RegistroComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideHttpClient(withInterceptors([apiInterceptor])),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    document.body.replaceChildren();
    http.verify();
  });

  it.each(['login', 'registro'])('mostra a marca vetorial e a composição editorial no %s', async (pagina) => {
    const fixture = pagina === 'login'
      ? TestBed.createComponent(LoginComponent)
      : TestBed.createComponent(RegistroComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;
    const editorial = tela.querySelector('app-editorial-acesso')!;
    const imagens = editorial.querySelectorAll<HTMLElement>('[role="img"]');
    expect(imagens).toHaveLength(1);
    const logo = imagens[0];
    expect(logo.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 32 34');
    expect(logo.getAttribute('aria-label')).toBe('Vértice — Gestão de locadoras');
    expect(logo.tabIndex).toBe(-1);
    expect(logo.closest('a,button,[tabindex]')).toBeNull();
    expect(editorial.querySelector('.marca-sub')).toBeNull();
    expect(editorial.textContent).not.toContain('Gestão de locadoras');
    expect(editorial.querySelector('h2')?.textContent).toBe(pagina === 'login'
      ? 'Operação sob controle.Caminho livre.' : 'Sua próxima fase começa aqui.');
    expect(editorial.querySelector('.editorial-foot')?.textContent).toBe('Vértice — Gestão que move sua locadora.');
    expect(tela.querySelector('main .marca-mobile [role="img"]')).not.toBeNull();
    expect(tela.querySelectorAll('form')).toHaveLength(1);
    // A ocultação responsiva é verificada no navegador.
  });

  it('exibe o aviso após registro sem criar host vazio de resumo de erro', async () => {
    const memoria = TestBed.inject(MemoriaSessao);
    const aviso = 'Conta criada. Entre com seu usuário e senha.';
    memoria.aviso.set(aviso);
    memoria.erro.set(null);
    memoria.revogacaoNaoConfirmada.set(false);

    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const elemento = fixture.nativeElement as HTMLElement;
    const mensagens = elemento.querySelector('.mensagens');
    expect(mensagens?.querySelector('[role="status"]')?.textContent).toBe(aviso);
    expect(mensagens?.children.length).toBe(1);
    expect(elemento.querySelector('app-resumo-erro')).toBeNull();
    expect(elemento.querySelector('#usuario')).not.toBeNull();
  });

  it('leva o foco ao resumo e não revela se o usuário existe', async () => {
    const fixture = TestBed.createComponent(LoginComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    await fixture.whenStable();

    const usuario = fixture.nativeElement.querySelector('#usuario') as HTMLInputElement;
    const senha = fixture.nativeElement.querySelector('#senha') as HTMLInputElement;
    usuario.value = 'ana';
    usuario.dispatchEvent(new Event('input', { bubbles: true }));
    senha.value = 'errada12';
    senha.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const formulario = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    formulario.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    const pedido = http.expectOne(`${URL_API}/api/v1/session/login`);
    pedido.flush({ title: 'usuario nao existe' }, { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve, 20));
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain(MENSAGEM_CREDENCIAL);
    expect(texto.toLowerCase()).not.toContain('não existe');
    expect(texto.toLowerCase()).not.toContain('nao existe');
    expect(texto.toLowerCase()).not.toContain('incorreta');
    expect(document.activeElement?.id).toBe('resumo-erro');
  });

  it('envia somente os campos do registro e pede login após criar a conta', async () => {
    const router = TestBed.inject(Router);
    const navegar = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const memoria = TestBed.inject(MemoriaSessao);
    const fixture = TestBed.createComponent(RegistroComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const tela = fixture.nativeElement as HTMLElement;
    const dados = { usuario: 'operacao', email: 'operacao@example.invalid', senha: 'senha-teste' };
    for (const [id, valor] of Object.entries(dados)) {
      const campo = tela.querySelector<HTMLInputElement>(`#${id}`)!;
      campo.value = valor;
      campo.dispatchEvent(new Event('input', { bubbles: true }));
    }
    tela.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const pedido = http.expectOne({ method: 'POST', url: `${URL_API}/api/v1/registro` });
    expect(pedido.request.body).toEqual({ username: dados.usuario, email: dados.email, password: dados.senha });
    pedido.flush({}, { status: 201, statusText: 'Created' });
    await fixture.whenStable();

    expect(navegar).toHaveBeenCalledOnce();
    expect(navegar).toHaveBeenCalledWith('/entrar');
    expect(memoria.aviso()).toBe('Conta criada. Entre com seu usuário e senha.');
    expect(memoria.accessToken()).toBeNull();
    expect(memoria.refreshToken()).toBeNull();
    http.expectNone(`${URL_API}/api/v1/session/login`);
  });
});
