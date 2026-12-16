# Sistema de Gestión de Estudiantes — Semana 15

Proyecto de práctica con HTML5, CSS3, Bootstrap, JavaScript, API REST Spring Boot y MySQL. Incluye CRUD, validaciones en frontend/backend, errores HTTP controlados, seguridad básica y pruebas JUnit/MockMvc.

## Inicio más sencillo (Windows + MySQL Workbench)

**Solo prepara la base una vez:**
1. Abre MySQL Workbench y conéctate a tu servidor local.
2. Abre `database/crear_bd_segura.sql` y pulsa el rayo ⚡ para ejecutarlo.
3. Confirma que aparezcan `bd_estudiantes` y la tabla `estudiantes`.

**Cada vez que quieras usar el sistema:**
1. Ejecuta `INICIAR_BACKEND.bat` con doble clic.
2. Escribe la contraseña de `root` de MySQL (si está vacía, pulsa ENTER).
3. Espera el mensaje `Started EstudiantesApplication`.
4. En VS Code abre `frontend/index.html` con Live Server (puerto 5500).
5. Usa el formulario para registrar, editar, buscar y eliminar estudiantes.

Si el inicio informa que MySQL80 está detenido, abre Inicio de Windows → Servicios → MySQL80 → Iniciar. Workbench administra la base, pero el servicio MySQL80 es el servidor que debe estar encendido.

## Comprobación y pruebas

- API local: `http://localhost:8080/api/estudiantes`
- Pruebas automáticas: doble clic en `PROBAR_PRUEBAS.bat` (debe terminar en `BUILD SUCCESS`).
- SQL seguro: `CREATE DATABASE IF NOT EXISTS` y `CREATE TABLE IF NOT EXISTS`; no borra la base ni los registros existentes.
- Reglas: nombres/apellidos obligatorios (2–60), DNI de 8 dígitos y único, correo válido y edad entre 15 y 100.
- Errores: 400 datos inválidos, 404 no encontrado, 409 DNI duplicado y 500 error interno sin stacktrace al cliente.

## Seguridad

El frontend usa `textContent`/`createElement` para mostrar datos; no inserta valores del usuario con `innerHTML`. El backend usa Spring Data JPA. No se incluyen contraseñas reales ni archivos `.env`. CORS permite los orígenes locales de Live Server configurados en `application.properties`.

## GitHub y despliegue

El ZIP es una copia de trabajo limpia; no incluye credenciales ni la carpeta `.git`. Para continuar con tu repositorio, abre tu proyecto original de Semana 14 y copia los archivos mejorados, o configura el remoto de tu repositorio en esta carpeta antes de hacer `git push`. No se inventan enlaces de GitHub ni de hosting: se conservan los que ya tengas.

Consulta `LEEME_PRIMERO.txt`, `docs/GUIA_PASO_A_PASO.md`, `docs/MATRIZ_PRUEBAS.md` y `docs/EXPLICACION_PARA_EXPOSICION.md`.
