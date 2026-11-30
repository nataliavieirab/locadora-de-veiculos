$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
if (-not $IsWindows -or [System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture -ne 'X64') {
    throw 'Empacotamento exige Windows x64.'
}
function Executar {
    param([string[]]$Comando)
    & $Comando[0] $Comando[1..($Comando.Length - 1)]
    if ($LASTEXITCODE -ne 0) { throw 'Empacotamento recusado.' }
}
$raiz = Join-Path $env:RUNNER_TEMP 'locadora-pacote'
if (Test-Path $raiz) { throw 'Destino deve ser novo.' }
$pacote = Join-Path $raiz 'api'
$projeto = 'src/Locadora.Api/Locadora.Api.csproj'
Executar -Comando @('dotnet', 'restore', $projeto, '-r', 'win-x64', '--locked-mode',
    '-p:UseAppHost=false', '-p:SelfContained=false',
    '-p:EnableRuntimePackDownload=false', '-p:EnableAppHostPackDownload=false')
Executar -Comando @('dotnet', 'publish', $projeto, '-p:PublishProfile=Windows',
    '--no-restore', '-o', $pacote)
Executar -Comando @('python', 'operacao/verificar-pacote.py', $pacote)
$zip = Join-Path $raiz 'api.zip'
Compress-Archive -Path (Join-Path $pacote '*') -DestinationPath $zip
$hash = (Get-FileHash $zip -Algorithm SHA256).Hash.ToLowerInvariant()
[System.IO.File]::WriteAllText((Join-Path $raiz 'api.sha256'), "$hash  api.zip`n")
Write-Output "Pacote SHA $env:GITHUB_SHA / SHA256 $hash; sem configuração privada."
