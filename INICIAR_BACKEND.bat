@echo off
setlocal
 title Sistema de Gestion de Estudiantes - Semana 15
cd /d "%~dp0"

 echo ==================================================
 echo   INICIO RAPIDO - SISTEMA DE ESTUDIANTES
 echo ==================================================
 echo.
 echo IMPORTANTE: MySQL Workbench es el administrador.
 echo El servidor MySQL80 debe estar iniciado.
 echo.

 powershell -NoProfile -Command "$s=Get-Service -Name 'MySQL80' -ErrorAction SilentlyContinue; if($s -and $s.Status -eq 'Running'){exit 0}else{exit 1}"
if errorlevel 1 (
  echo [ERROR] El servicio MySQL80 no esta iniciado.
  echo Abre Windows: Inicio ^> Servicios ^> MySQL80 ^> Iniciar.
  echo Luego vuelve a ejecutar este archivo.
  pause
  exit /b 1
)

 echo.
 set /p DB_PASSWORD=Escribe la contrasena de MySQL (si no tiene, pulsa ENTER):
 set "DB_URL=jdbc:mysql://localhost:3306/bd_estudiantes?useSSL=false^&serverTimezone=UTC^&allowPublicKeyRetrieval=true"
 set "DB_USER=root"
 set "CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:5501,http://localhost:5501"

 set "MVN="
 where mvn.cmd >nul 2>&1
 if not errorlevel 1 set "MVN=mvn.cmd"
 if not defined MVN (
   for /r "%USERPROFILE%\Downloads" %%F in (mvn.cmd) do if not defined MVN set "MVN=%%F"
 )
 if not defined MVN (
   echo [ERROR] No se encontro Maven.
   echo Instala Maven o deja su carpeta extraida dentro de Descargas.
   pause
   exit /b 1
 )

 echo.
 echo Maven: %MVN%
 echo Iniciando backend en http://localhost:8080/api/estudiantes
 echo No cierres esta ventana mientras uses el sistema.
 echo.
 cd /d "%~dp0backend"
 call "%MVN%" spring-boot:run
 echo.
 echo El backend se detuvo. Revisa el primer error mostrado arriba.
 pause
endlocal
