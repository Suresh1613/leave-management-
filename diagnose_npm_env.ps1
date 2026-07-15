$reportPath = Join-Path $PSScriptRoot 'npm_env_report.txt'
$nodePath = 'C:\Program Files\nodejs'
$npmGlobal = Join-Path $env:APPDATA 'npm'
$processPath = $env:Path
$userPath = [Environment]::GetEnvironmentVariable('Path','User')
$machinePath = [Environment]::GetEnvironmentVariable('Path','Machine')
$tests = @(
    "ProcessPath=$processPath",
    "UserPath=$userPath",
    "MachinePath=$machinePath",
    "NodePathExists=" + (Test-Path $nodePath),
    "NpmGlobalExists=" + (Test-Path $npmGlobal),
    "ProcessHasNodePath=" + ($processPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $nodePath } | Measure-Object).Count,
    "ProcessHasNpmGlobal=" + ($processPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $npmGlobal } | Measure-Object).Count,
    "UserHasNodePath=" + ($userPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $nodePath } | Measure-Object).Count,
    "UserHasNpmGlobal=" + ($userPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $npmGlobal } | Measure-Object).Count,
    "MachineHasNodePath=" + ($machinePath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $nodePath } | Measure-Object).Count,
    "MachineHasNpmGlobal=" + ($machinePath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -eq $npmGlobal } | Measure-Object).Count,
    "NpmCmdExists=" + (Test-Path (Join-Path $nodePath 'npm.cmd')),
    "NpxCmdExists=" + (Test-Path (Join-Path $nodePath 'npx.cmd'))
)
$tests | Set-Content -Path $reportPath -Encoding utf8
Write-Output "Wrote diagnostics to $reportPath"
