@echo off
rem Install dependencies using explicit Node executable and npm CLI.
cd /d "%~dp0"
"C:\Program Files\nodejs\node.exe" "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
