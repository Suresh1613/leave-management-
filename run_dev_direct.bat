@echo off
rem Start Vite dev server using explicit Node executable and vite CLI.
cd /d "%~dp0"
"C:\Program Files\nodejs\node.exe" "%~dp0node_modules\vite\bin\vite.js" --host 0.0.0.0
