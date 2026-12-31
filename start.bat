@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title CS50P Studio

echo.
echo  CS50P Studio launcher
echo  ---------------------

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 22 or newer: https://nodejs.org/
  pause
  exit /b 1
)

where python >nul 2>nul
if errorlevel 1 (
  echo Python 3 was not found. Install Python 3 and make sure "python" is on PATH.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)

if not exist "dist\index.html" (
  echo Building the app...
  call npm run build
  if errorlevel 1 (
    echo Build failed.
    pause
    exit /b 1
  )
)

for /f "usebackq delims=" %%P in (`powershell -NoProfile -Command "$used = (Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue).LocalPort; $p = 4173; while ($used -contains $p) { $p++ }; $p"`) do set "PORT=%%P"
if not defined PORT set "PORT=4173"

if not "%PORT%"=="4173" (
  echo Port 4173 is busy. Skipping to port %PORT%.
)

set "HOST=127.0.0.1"

if not "%CS50P_NO_OPEN%"=="1" (
  start "" powershell -NoProfile -WindowStyle Hidden -Command "for ($i = 0; $i -lt 40; $i++) { try { Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:%PORT%/api/health' -TimeoutSec 1 | Out-Null; Start-Process 'http://127.0.0.1:%PORT%'; break } catch { Start-Sleep -Milliseconds 500 } }"
)

echo Starting CS50P Studio at http://127.0.0.1:%PORT%
echo Press Ctrl+C to stop.
echo.
call npm start
