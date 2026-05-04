@echo off
cd /d "%~dp0"

REM Get local IP
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do set IP=%%a
set IP=%IP: =%

echo.
echo ================================================
echo   Inventory Account - Desktop App
echo ================================================
echo.
echo  Iniciando servidor local...
echo  URL local:   http://127.0.0.1:5000
echo  URL red:     http://%IP%:5000
echo.
echo  Para otros dispositivos en la misma red:
echo  abre http://%IP%:5000 en el navegador
echo.
echo ================================================
echo.

python server.py
