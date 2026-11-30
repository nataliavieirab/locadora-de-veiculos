$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
if (-not $IsWindows -or [System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture -ne 'X64') {
    throw 'Exige PowerShell 7 e .NET Windows x64.'
}
function Executar {
    param([string[]]$Comando)
    & $Comando[0] $Comando[1..($Comando.Length - 1)]
    if ($LASTEXITCODE -ne 0) { throw 'Qualificação falhou; publicação bloqueada.' }
}
$projeto = 'tests/Locadora.Processamento.Tests/Locadora.Processamento.Tests.csproj'
$propriedades = @('-r', 'win-x64', '-p:UseAppHost=false', '-p:SelfContained=false',
    '-p:EnableRuntimePackDownload=false', '-p:EnableAppHostPackDownload=false')
Executar -Comando (@('dotnet', 'restore', $projeto, '--locked-mode') + $propriedades)
# Assembly próprio: nenhum AssemblyInitialize SQL, sem skip nem substituto de SQL.
Executar -Comando (@('dotnet', 'test', $projeto, '-c', 'Release', '--no-restore', '--filter',
    'FullyQualifiedName~ProcessamentoImagemTests|FullyQualifiedName~AdmissaoImagemTests') + $propriedades)
$saida = Join-Path ([System.IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
try {
    $probe = 'ensaios/Fotos.Windows/Fotos.Windows.csproj'
    Executar -Comando (@('dotnet', 'restore', $probe, '--locked-mode') + $propriedades)
    Executar -Comando (@('dotnet', 'publish', $probe, '-c', 'Release', '--no-restore', '-o', $saida) + $propriedades)
    $nativo = Join-Path $saida 'libSkiaSharp.dll'
    if (-not (Test-Path $nativo)) { throw 'Pacote do ensaio sem nativo esperado.' }
    Remove-Item -LiteralPath $nativo
    Executar -Comando @('dotnet', (Join-Path $saida 'Fotos.Windows.dll'))
} finally {
    # Remove somente diretório temporário próprio, nunca o pacote da API.
    if (Test-Path $saida) { Remove-Item -LiteralPath $saida -Recurse -Force }
}
Write-Output 'Recorte Windows aprovado; isto não qualifica App Service/F1 ou integrações SQL.'
