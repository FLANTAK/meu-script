@echo off
:: Testa dois caminhos comuns do Chrome para não dar erro
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    set CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"
) else (
    set CHROME="C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
)

:: Garante que as pastas de dados existam para não dar erro de permissão
if not exist "C:\SNIPER_DATA\P1" mkdir "C:\SNIPER_DATA\P1"
if not exist "C:\SNIPER_DATA\P2" mkdir "C:\SNIPER_DATA\P2"

set EXT_PATH="%~dp0"

echo 🚀 Iniciando Operacao Sniper...

:: PERFIL 01
start "" %CHROME% --profile-directory="Perfil_01" --load-extension=%EXT_PATH% --disable-web-security --user-data-dir="C:\SNIPER_DATA\P1" "https://www.99freelas.com.br/projects"

timeout /t 5

:: PERFIL 02
start "" %CHROME% --profile-directory="Perfil_02" --load-extension=%EXT_PATH% --disable-web-security --user-data-dir="C:\SNIPER_DATA\P2" "https://www.99freelas.com.br/projects"

echo ✅ Perfis abertos. Verifique o Console (F12).
pause