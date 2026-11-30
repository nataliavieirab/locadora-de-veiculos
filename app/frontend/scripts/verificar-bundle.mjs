import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { validarOrigemApi } from '../src/app/core/validar-origem-api.ts';

const raiz = 'dist/frontend/browser';
const origem = validarOrigemApi(process.env.URL_API_PUBLICA ?? '');
const fallback = JSON.parse(readFileSync(join(raiz, 'staticwebapp.config.json'), 'utf8'));
assert.equal(fallback.navigationFallback.rewrite, '/index.html');
assert.deepEqual(fallback.navigationFallback.exclude, ['/api', '/api/*', '/assets/*', '/media/*', '/.*', '/*.*']);
assert.deepEqual(Object.keys(fallback), ['navigationFallback']); // Sem API/proxy/auth vinculados.
assert.ok(readFileSync(join(raiz, 'index.html'), 'utf8').includes('<app-root>'));
let destinoEncontrado = false;
let quantidade = 0;
function inspecionar(pasta) {
  for (const item of readdirSync(pasta, { withFileTypes: true })) {
    const caminho = join(pasta, item.name);
    if (item.isDirectory()) { inspecionar(caminho); continue; }
    quantidade++;
    assert.ok(!/\.map$|\.env|appsettings|secrets|\.pdb$/i.test(item.name), 'Arquivo indevido.');
    if (!/\.(?:js|css|html|json|txt)$/.test(item.name)) continue;
    const conteudo = readFileSync(caminho, 'utf8');
    destinoEncontrado ||= conteudo.includes(origem);
    // Termos ".localhost" no validador são negações, não destinos de chamada.
    assert.ok(!/https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])|ORIGEM_API_PUBLICA|api\/v1\/api\/v1/i.test(conteudo), 'Destino local ou substituição incorreta.');
    assert.ok(!/AccountKey=|Password=|SharedAccessSignature=|BEGIN PRIVATE KEY|Autenticacao__Jwt__Chaves|Fotos__R2__SecretKey/i.test(conteudo), 'Possível configuração privada.');
  }
}
inspecionar(raiz);
assert.ok(destinoEncontrado, 'Origem pública não encontrada.');
console.log(`Bundle inspecionado: ${quantidade} arquivos, origem pública presente, fallback/exclusões corretos; sem padrões privados conhecidos.`);
