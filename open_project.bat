@echo off
setlocal

set ROOT=%~dp0
cd /d "%ROOT%"

echo [1/3] Open this folder in VS Code...
where code >nul 2>&1
if %ERRORLEVEL%==0 (
  start "" code "%ROOT%"
) else (
  echo VS Code command not found in PATH. Skipped.
)

echo [2/3] Open index.html in default browser...
if exist "%ROOT%index.html" (
  start "" "%ROOT%index.html"
) else (
  echo index.html not found.
)

echo [3/3] Start local server on http://localhost:5500 (optional)...
where py >nul 2>&1
if %ERRORLEVEL%==0 (
  start "LocalServer" cmd /k "cd /d "%ROOT%" ^& py -m http.server 5500"
) else (
  echo Python launcher not found. Skipped local server.
)

echo Done.
endlocal
