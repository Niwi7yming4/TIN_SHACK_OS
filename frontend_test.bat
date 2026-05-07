@echo off
setlocal
chcp 65001 >nul

set "ROOT=%~dp0"
cd /d "%ROOT%"

echo =============================================
echo Frontend Test Launcher (Vite + React)
echo Project: %ROOT%
echo =============================================

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js not found in PATH.
  echo Please install Node.js LTS first: https://nodejs.org/
  pause
  exit /b 1
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo [ERROR] npm.cmd not found in PATH.
  echo Please reinstall Node.js or fix PATH.
  pause
  exit /b 1
)

if not exist "%ROOT%package.json" (
  echo [ERROR] package.json not found.
  pause
  exit /b 1
)

if not exist "%ROOT%node_modules" (
  echo [INFO] Installing dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

echo [INFO] Starting frontend test server...
echo [INFO] URL: http://localhost:5173
call npm.cmd run dev -- --host --open

if errorlevel 1 (
  echo [ERROR] Failed to start dev server.
  pause
  exit /b 1
)

endlocal
