@echo off
title Wulan Birthday - Local Server
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js belum terpasang atau belum masuk PATH.
    echo Silakan pasang Node.js terlebih dahulu.
    pause
    exit /b 1
)

node server.js 8080

echo.
echo Server berhenti. Tekan tombol apa saja untuk menutup jendela ini.
pause >nul
