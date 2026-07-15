$nodePath = 'C:\Program Files\nodejs'
$npmGlobal = Join-Path $env:APPDATA 'npm'
$userPath = [Environment]::GetEnvironmentVariable('Path','User')
$paths = $userPath -split ';' | Where-Object { $_ -ne '' }
$added = $false
if (-not ($paths -contains $nodePath)) {
    $paths += $nodePath
    $added = $true
}
if (-not ($paths -contains $npmGlobal)) {
    $paths += $npmGlobal
    $added = $true
}
$newPath = ($paths -join ';').TrimEnd(';')
[Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
$report = @(
    "NodePath=$nodePath",
    "NpmGlobal=$npmGlobal",
    "Added=$added",
    "NewUserPath=$newPath"
)
$report | Set-Content -Path "$PSScriptRoot\path_add_report.txt"
Write-Output "Updated user PATH. Restart your terminal or VS Code to apply."
