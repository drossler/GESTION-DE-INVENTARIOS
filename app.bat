@echo off
REM Inventory Account - Launcher
REM Opens the app in Chrome App mode (PWA style)

cd /d "%~dp0"

REM Check if server is already running
curl -s http://127.0.0.1:5000/health >nul 2>&1
if %errorlevel% neq 0 (
    echo Iniciando servidor...
    start /B python server.py
    timeout /t 3 /nobreak >nul 2>&1
)

REM Get local IP for network access
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do set IP=%%a
set IP=%IP: =%

REM Try Chrome first, then Edge
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
    "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:5000 --window-size=480,900
) else if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
    "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --app=http://127.0.0.1:5000 --window-size=480,900
) else (
    start msedge --app=http://127.0.0.1:5000 --window-size=480,900
)
