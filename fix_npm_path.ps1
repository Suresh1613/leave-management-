# Fix npm/node PATH for this user account.
$nodePath = 'C:\Program Files\nodejs'
$npmGlobal = Join-Path $env:APPDATA 'npm'
$userPath = [Environment]::GetEnvironmentVariable('Path','User')
$paths = ($userPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -and $_ -ne $nodePath -and $_ -ne $npmGlobal })
$paths += $nodePath
$paths += $npmGlobal
$newPath = ($paths | Select-Object -Unique) -join ';'
[Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
Write-Output "Updated user PATH with:
  $nodePath
  $npmGlobal"
Write-Output "Please close and reopen your terminal or VS Code before running npm commands."
Write-Output "If you want to use npm right now in this terminal, run:"
Write-Output "  `$env:Path = '$nodePath;$newPath'"
