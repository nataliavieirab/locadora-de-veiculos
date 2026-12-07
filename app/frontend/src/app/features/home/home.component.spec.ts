import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { HomeComponent } from './home.component';

describe('Home pública', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
  }));

  it('carrega a raiz sem sessão e encaminha para acesso ou registro', async () => {
    const navegacao = await RouterTestingHarness.create('/');
    const home = navegacao.routeNativeElement!;
    expect(home.querySelector('h1')?.textContent).toContain('Uma gestão mais inteligente');
    expect(home.querySelector('.chamada a')?.getAttribute('href')).toBe('/entrar');
    expect(home.querySelector('a[href="/registrar"]')?.textContent).toContain('Criar conta');
    expect(home.querySelector('[role="img"].quadro [inert]')).not.toBeNull();
    TestBed.inject(HttpTestingController).verify();
  });

  it('reabre a raiz na SPA com sessão e aponta ao painel sem consultar a API', async () => {
    const navegacao = await RouterTestingHarness.create('/entrar');
    const memoria = TestBed.inject(MemoriaSessao);
    memoria.accessToken.set('token-local-de-teste');
    await navegacao.navigateByUrl('/', HomeComponent);
    const link = navegacao.routeNativeElement!.querySelector('.chamada a');
    expect(link?.getAttribute('href')).toBe('/painel');
    expect(memoria.accessToken()).toBeTruthy();
    expect(navegacao.routeNativeElement?.querySelector('app-shell-cadastral')).toBeNull();
    TestBed.inject(HttpTestingController).verify();
  });
});
