@echo off
 title Verificar servidor MySQL
 echo Comprobando servicio MySQL80...
 powershell -NoProfile -Command "$s=Get-Service -Name 'MySQL80' -ErrorAction SilentlyContinue; if(-not $s){Write-Host 'No existe el servicio MySQL80. Verifica el nombre en Servicios de Windows.' -ForegroundColor Red; exit 1}; Write-Host ('Estado: ' + $s.Status); if($s.Status -ne 'Running'){Write-Host 'Abre Servicios de Windows, selecciona MySQL80 y pulsa Iniciar.' -ForegroundColor Yellow; exit 1}; Write-Host 'MySQL esta listo.' -ForegroundColor Green"
 pause
