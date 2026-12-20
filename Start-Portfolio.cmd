@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 goto offline
node.exe launch.cjs
if errorlevel 1 goto offline
exit /b 0
:offline
start "" "%~dp0Sri-Charan-Portfolio.html"
