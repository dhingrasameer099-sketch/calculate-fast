@echo off
title Calculate Fast - Local Development Server
echo ========================================================
echo   Calculate Fast - Local Development Server
echo   Open your browser at: http://localhost:8080/
echo ========================================================
powershell -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
