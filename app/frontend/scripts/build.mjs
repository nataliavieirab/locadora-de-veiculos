import { spawnSync } from 'node:child_process';
import { validarOrigemApi } from '../src/app/core/validar-origem-api.ts';

try {
  const origem = validarOrigemApi(process.env.URL_API_PUBLICA ?? '');
  const resultado = spawnSync(process.execPath, [
    'node_modules/@angular/cli/bin/ng.js', 'build', '--configuration=production',
    `--define=ORIGEM_API_PUBLICA=${JSON.stringify(origem)}`, ...process.argv.slice(2),
  ], { stdio: 'inherit' });
  process.exitCode = resultado.status ?? 1;
} catch {
  console.error('Build recusado: configure URL_API_PUBLICA com origem pública HTTPS, sem caminho ou credenciais.');
  process.exitCode = 1;
}
