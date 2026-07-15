@echo off
rem Run Vite dev server using explicit Node/npm paths.
set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
cd /d "%~dp0"
if not exist package.json (
  echo package.json not found in %~dp0
  exit /b 1
)
npm run dev
