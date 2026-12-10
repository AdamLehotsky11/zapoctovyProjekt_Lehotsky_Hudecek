@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Spusteni aplikace - objednavky PC
pushd "%~dp0app" 2>nul
if errorlevel 1 (
    echo Chybi slozka app. Rozbalte cely projekt a ponechte tento soubor vedle slozky app.
    pause
    exit /b 1
)
if not exist "package.json" goto missing
if not exist "package-lock.json" goto missing
where node.exe >nul 2>&1 || goto neednode
where npm.cmd >nul 2>&1 || goto neednode
node.exe -e "const [m,n]=process.versions.node.split('.').map(Number);process.exit((m===20&&n>=19)||(m===22&&n>=12)||m>22?0:1)"
if errorlevel 1 goto neednode

if not exist "node_modules\.bin\vite.cmd" goto install
fc /b "package-lock.json" "node_modules\.launcher-lock" >nul 2>&1
if not errorlevel 1 goto startapp

:install
echo Pripravuji balicky. Pri prvnim spusteni je potreba internet.
call npm.cmd ci --include=dev --no-audit --no-fund
if errorlevel 1 (
    echo Instalace selhala. Zkontrolujte pripojeni a chybovou zpravu vyse.
    goto fail
)
copy /y "package-lock.json" "node_modules\.launcher-lock" >nul

:startapp
echo Spoustim aplikaci. Toto okno ponechte otevrene.
echo Pokud se prohlizec neotevre, pouzijte adresu vypsanou u Local.
echo Pro ukonceni stisknete Ctrl+C nebo zavrete okno.
call npm.cmd run dev -- --host localhost --port 5173 --open
if errorlevel 1 (
    echo Spusteni bylo preruseno nebo selhalo. Podrobnosti jsou vyse.
    goto fail
)
popd
exit /b 0

:missing
echo Ve slozce app chybi package.json nebo package-lock.json. Stahnete cely projekt.
goto fail

:neednode
echo Nainstalujte aktualni Node.js LTS vcetne npm z https://nodejs.org/
echo Pote znovu spustte tento soubor.

:fail
popd
pause
exit /b 1
