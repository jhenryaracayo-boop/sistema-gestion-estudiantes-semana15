# Matriz de pruebas manuales — completar con resultados reales

| N.º | Caso | Resultado esperado | HTTP | Obtenido | ¿Pasó? |
|---:|---|---|---:|---|---|
| 1 | Registrar datos válidos | Se guarda y aparece en la tabla | 201 | | |
| 2 | Nombres vacíos | Nombres obligatorios | 400 | | |
| 3 | DNI con letras o menos de 8 dígitos | Mensaje de formato DNI | 400 | | |
| 4 | Correo sin @ | Mensaje de correo inválido | 400 | | |
| 5 | Edad 5 o 200 | Mensaje de rango de edad | 400 | | |
| 6 | DNI ya existente | Mensaje de duplicado | 409 | | |
| 7 | Consultar ID 9999 inexistente | Mensaje no encontrado | 404 | | |
| 8 | Detener backend y registrar | Aviso de falta de conexión | — | | |
| 9 | Texto HTML en nombres | Se muestra como texto, no se ejecuta | — | | |

## Revisión de seguridad

| Control | Cumple (Sí/No) | Evidencia |
|---|---|---|
| Validación en backend | | |
| Datos externos mostrados con textContent | | |
| Sin credenciales en código ni historial | | |
| CORS limitado a orígenes necesarios | | |
| Spring Data JPA; sin SQL concatenado | | |
| Errores sin detalles técnicos al cliente | | |

## Estándares

| Criterio | Cumple / ajuste |
|---|---|
| Clases PascalCase y métodos camelCase | |
| Paquetes controller, entity, repository y exception | |
| Endpoints REST en plural y minúsculas | |
| Códigos HTTP adecuados | |
| JSON de error uniforme | |
| JavaScript con const/let y funciones descriptivas | |
| Sin código de depuración innecesario | |
| Sin secretos ni datos reales en el repositorio | |

## Incidencias de despliegue

| Incidencia | Causa probable | Solución | Commit |
|---|---|---|---|
| | | | |
