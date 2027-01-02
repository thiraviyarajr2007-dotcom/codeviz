@echo off
REM vexp-hint: PreInvocation. Fails open. Managed by vexp.
set "VEXP_BIN=C:\Users\thira\.antigravity-ide\extensions\vexp.vexp-vscode-3.6.4-win32-x64\binaries\vexp-core-win32-x64\vexp-core.exe"
if not exist "%VEXP_BIN%" exit /b 0
set "VEXP_HOOK_AGENT=antigravity"
powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0vexp-hook.ps1" hint project 2>nul
exit /b 0
