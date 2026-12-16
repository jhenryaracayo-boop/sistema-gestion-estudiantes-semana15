.\PROBAR_PRUEBAS.bat@echo off
 title Pruebas automatizadas - Semana 15
cd /d "%~dp0"
set "MVN="
where mvn.cmd >nul 2>&1
if not errorlevel 1 set "MVN=mvn.cmd"
if not defined MVN for /r "%USERPROFILE%\Downloads" %%F in (mvn.cmd) do if not defined MVN set "MVN=%%F"
if not defined MVN (
 echo No se encontro Maven. Revisa la carpeta Descargas o el PATH.
 pause
 exit /b 1
)
cd /d "%~dp0backend"
call "%MVN%" clean test
pause
