export function validarOrigemApi(valor: string): string {
  const mensagem = 'Informe uma origem pública HTTPS da API, sem caminho ou credenciais.';
  let url: URL;
  try {
    url = new URL(valor);
  } catch {
    throw new Error(mensagem);
  }
  if (
    url.protocol !== 'https:' || url.origin !== valor || url.username || url.password ||
    !url.hostname.includes('.') || url.hostname.endsWith('.localhost') ||
    url.hostname.endsWith('.local') || url.hostname.endsWith('.internal') ||
    /^[\d.]+$/.test(url.hostname) || url.hostname.startsWith('[')
  ) {
    throw new Error(mensagem);
  }
  return url.origin;
}
