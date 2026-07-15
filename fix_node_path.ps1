$nodePath = 'C:\Program Files\nodejs'
$userPath = [Environment]::GetEnvironmentVariable('Path','User')
$paths = if ($userPath) { $userPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ } } else { @() }
if (-not ($paths -contains $nodePath)) {
    $paths += $nodePath
}
$newPath = ($paths | Select-Object -Unique) -join ';'
[Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
Write-Output "Added Node.js path to user PATH: $nodePath"
Write-Output "Please close and reopen VS Code and your terminal before using node/npm."
Write-Output "If you want to test immediately in this terminal, run: `$env:Path = '$nodePath;' + $env:Path"