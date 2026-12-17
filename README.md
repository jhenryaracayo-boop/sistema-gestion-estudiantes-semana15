# Sistema de Gestión de Estudiantes — Semana 15

Aplicación web con HTML5, CSS3, Bootstrap, JavaScript, API REST Spring Boot y MySQL. Incluye CRUD, validaciones en frontend y backend, errores HTTP controlados, seguridad básica y pruebas JUnit/MockMvc.

## Ejecución local (Windows + MySQL Workbench)

1. Ejecutar una vez `database/crear_bd_segura.sql` en Workbench.
2. Verificar que el servicio MySQL80 esté iniciado.
3. Ejecutar `INICIAR_BACKEND.bat` y esperar `Started EstudiantesApplication`.
4. Abrir `frontend/index.html` con Live Server.

API local: `http://localhost:8080/api/estudiantes`

## Variables de entorno

| Variable | Uso |
|----------|-----|
| DB_URL | URL JDBC de la base de datos |
| DB_USER | Usuario de la base de datos |
| DB_PASSWORD | Contraseña de la base de datos |
| CORS_ORIGINS | Orígenes permitidos del frontend |

## Validaciones

- Nombres y apellidos: obligatorios, de 2 a 60 caracteres.
- DNI: 8 dígitos, único.
- Correo: formato válido.
- Edad: entre 15 y 100.

## Manejo de errores

| Código | Situación |
|--------|-----------|
| 400 | Datos inválidos |
| 404 | Estudiante no encontrado |
| 409 | DNI duplicado |
| 500 | Error interno sin stacktrace |

## Pruebas

- Automatizadas: `mvn test` en `backend` (7 pruebas, 0 fallos).
- Manuales: ver `docs/MATRIZ_PRUEBAS.md`.

## Seguridad

- Sin contraseñas en `application.properties`; se usan variables de entorno.
- CORS restringido a orígenes concretos.
- Datos mostrados con `textContent` y `createElement`.
- Acceso a datos con Spring Data JPA.