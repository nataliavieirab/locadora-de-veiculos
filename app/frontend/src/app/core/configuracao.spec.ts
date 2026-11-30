import { URL_API } from './configuracao';
import { validarOrigemApi } from './validar-origem-api';

describe('Origem pública da API', () => {
  it('preserva configuração local e aceita origem HTTPS sem prefixo', () => {
    expect(URL_API).toBe('http://127.0.0.1:5285');
    const origem = validarOrigemApi('https://locadora-sintetica.azurewebsites.net');
    expect(`${origem}/api/v1/veiculos`).toBe('https://locadora-sintetica.azurewebsites.net/api/v1/veiculos');
  });
  it.each([
    '', 'http://api.example.com', 'https://localhost', 'https://127.0.0.1',
    'https://[::1]', 'https://api.localhost', 'https://api.local', 'https://api.internal',
    'https://api.example.com/', 'https://api.example.com/api/v1',
    'https://api.example.com?segredo=teste', 'https://api.example.com#fragmento',
    'https://usuario:senha@api.example.com', 'https://api.example.com\n',
  ])('recusa destino não produtivo sem reproduzir entrada: %s', (valor) => {
    expect(() => validarOrigemApi(valor)).toThrow('Informe uma origem pública HTTPS da API, sem caminho ou credenciais.');
  });
});
