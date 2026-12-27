@echo off
cd /d "%~dp0"
echo Installing ClientTime. Close ClientTime if it is running.
call npm install && call npm run pack && powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\create-shortcut.ps1"
pause
