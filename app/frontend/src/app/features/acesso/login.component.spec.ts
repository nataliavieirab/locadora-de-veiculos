import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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

  it.each(['login', 'registro'])('compartilha logo única sem ação/foco e preserva editorial/rodapés no %s', async (pagina) => {
    const fixture = pagina === 'login'
      ? TestBed.createComponent(LoginComponent)
      : TestBed.createComponent(RegistroComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;
    const editorial = tela.querySelector('app-editorial-acesso')!;
    const imagens = editorial.querySelectorAll<HTMLImageElement>('img');
    expect(imagens).toHaveLength(1);
    const logo = imagens[0];
    expect(logo.classList.contains('marca')).toBe(true);
    expect(logo.getAttribute('src')).toBe('/logo-vertice.svg');
    expect([logo.width, logo.height]).toEqual([168, 45]);
    expect(logo.alt).toBe('Vértice — Gestão de locadoras');
    expect(logo.tabIndex).toBe(-1);
    expect(logo.closest('a,button,[tabindex]')).toBeNull();
    expect(editorial.querySelector('.marca-sub')).toBeNull();
    expect(editorial.textContent).not.toContain('Gestão de locadoras');
    expect(editorial.querySelector('h2')?.textContent).toBe(pagina === 'login'
      ? 'Operação sobcontrole.Caminho livre.' : 'Sua próxima fasecomeça aqui.');
    expect(editorial.querySelectorAll('.acento, .ciclo, .editorial-foot')).toHaveLength(3);
    expect(editorial.querySelector('.editorial-foot')?.textContent).toBe('Feito para quem conduz a operação.');
    expect(tela.querySelector('main img')).toBeNull();
    expect(tela.querySelector('.rodape')?.textContent).toContain('Vértice · Gestão de locadoras');
    expect(tela.querySelectorAll('form')).toHaveLength(1);
    // JSDOM não mede a ocultação responsiva nem decodifica o SVG; inspeção/E2E o fazem.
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
});
