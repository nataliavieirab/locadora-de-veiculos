import { TestBed } from '@angular/core/testing';
import { AlternadorTemaComponent } from './alternador-tema.component';

describe('AlternadorTemaComponent', () => {
  afterEach(() => {
    document.body.replaceChildren();
    delete document.documentElement.dataset['theme'];
  });

  it('mantém a dica no conjunto acionador/conteúdo e a oculta ao sair sem foco', async () => {
    const fixture = TestBed.createComponent(AlternadorTemaComponent);
    const host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);
    fixture.detectChanges();
    host.dispatchEvent(new Event('pointerenter'));
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')?.textContent).toBe('Ativar tema claro');
    host.querySelector('button')!.dispatchEvent(new Event('pointerleave'));
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).not.toBeNull();
    host.dispatchEvent(new Event('pointerleave'));
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).toBeNull();
  });

  it('dispensa a dica por Escape sem perder foco nem mudar o tema', async () => {
    const fixture = TestBed.createComponent(AlternadorTemaComponent);
    const host = fixture.nativeElement as HTMLElement;
    document.body.appendChild(host);
    fixture.detectChanges();
    const botao = host.querySelector('button')!;
    botao.focus();
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).not.toBeNull();
    botao.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).toBeNull();
    expect(document.activeElement).toBe(botao);
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('dispensa hover por Escape com foco fora do botão e remove o listener ao destruir', async () => {
    const fixture = TestBed.createComponent(AlternadorTemaComponent);
    const host = fixture.nativeElement as HTMLElement;
    const campo = document.createElement('input');
    document.body.append(host, campo);
    fixture.detectChanges();
    campo.focus();
    host.dispatchEvent(new Event('pointerenter'));
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).not.toBeNull();
    const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    campo.dispatchEvent(escape);
    await fixture.whenStable();
    expect(host.querySelector('.dica-tema')).toBeNull();
    expect(document.activeElement).toBe(campo);
    expect(escape.defaultPrevented).toBe(true);
    const proximoEscape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    campo.dispatchEvent(proximoEscape);
    expect(proximoEscape.defaultPrevented).toBe(false);
    const remover = vi.spyOn(document, 'removeEventListener');
    fixture.destroy();
    expect(remover).toHaveBeenCalledWith('keydown', expect.any(Function), true);
    vi.restoreAllMocks();
  });
});
