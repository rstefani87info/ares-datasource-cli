@echo off
setlocal

set "CLI_PATH=..\bin\ares-datasource.js"
set "OUT_DIR=.\output"

echo === Generazione di un DataSource Setting (Modalita' Non-Interattiva) ===
node "%CLI_PATH%" --type datasource --name AppDb --driver mysql --outDir "%OUT_DIR%\datasources"
if %ERRORLEVEL% neq 0 (
    echo Errore durante la generazione del datasource setting.
    exit /b %ERRORLEVEL%
)

echo.
echo === Generazione di un DataSourceQuery Setting (Modalita' Non-Interattiva) ===
node "%CLI_PATH%" --type query --name getUser --connection default --outDir "%OUT_DIR%\queries"
if %ERRORLEVEL% neq 0 (
    echo Errore durante la generazione della query setting.
    exit /b %ERRORLEVEL%
)

echo.
echo === Scaffolding completato con successo. I file generati si trovano in %OUT_DIR% ===
endlocal
pause
