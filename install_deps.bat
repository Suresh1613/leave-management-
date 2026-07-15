@echo off
rem Install Node dependencies using explicit Node/npm paths.
set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
cd /d "%~dp0"
if not exist package.json (
  echo package.json not found in %~dp0
  exit /b 1
)
npm install
