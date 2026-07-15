$nodePath = 'C:\Program Files\nodejs'
$npmGlobal = Join-Path $env:APPDATA 'npm'
$userPath = [Environment]::GetEnvironmentVariable('Path','User')
$paths = ($userPath -split ';' | Where-Object { $_ -ne '' })
$added = @()
if (-not ($paths -contains $nodePath)) {
    $paths += $nodePath
    $added += $nodePath
}
if (-not ($paths -contains $npmGlobal)) {
    $paths += $npmGlobal
    $added += $npmGlobal
}
$newPath = ($paths -join ';').TrimEnd(';')
[Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
$report = @(
    "NodePath=$nodePath",
    "NpmGlobal=$npmGlobal",
    "AddedPaths=$($added -join ', ')",
    "NewUserPath=$newPath"
)
$report | Set-Content -Path "$PSScriptRoot\setup_project_report.txt"
Write-Output "User PATH updated. Restart your terminal or VS Code after running this script."
if (Test-Path "$nodePath\npm.cmd") {
    Write-Output "Installing project dependencies..."
    Set-Location "$PSScriptRoot"
    & "$nodePath\npm.cmd" install
    Write-Output "Dependency install finished. Run 'npm run dev' in a new terminal."
} else {
    Write-Error "Could not find npm.cmd at $nodePath. Please verify Node.js installation." 
}
