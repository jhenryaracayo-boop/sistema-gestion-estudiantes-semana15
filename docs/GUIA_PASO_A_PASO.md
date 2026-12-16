# Guía breve de ejecución y entrega

## 1. Preparación
- Verificar conexión local en MySQL Workbench.
- Ejecutar `database/crear_bd_segura.sql` una sola vez.
- Confirmar que MySQL80 esté iniciado.
- Iniciar el backend con `INICIAR_BACKEND.bat` y el frontend con Live Server.

## 2. Actividad 2: validaciones backend
La entidad `Estudiante` aplica `@NotBlank`, `@Size`, `@Pattern`, `@Email`, `@Min` y `@Max`. El controlador activa `@Valid` al crear y actualizar. Un registro inválido responde 400 y no se guarda.

## 3. Actividad 3: excepciones
`GlobalExceptionHandler` centraliza errores: 400 validación, 404 estudiante inexistente, 409 DNI duplicado e 500 error interno. La respuesta JSON contiene fecha, estado, error, mensaje y detalles. No se entrega stacktrace al navegador.

## 4. Actividad 4: frontend y seguridad
El formulario usa validación HTML5. JavaScript presenta mensajes de la API y de conexión. Los datos se insertan con `createElement` y `textContent`; no se usa `innerHTML` para datos externos. Se utiliza Spring Data JPA, CORS con orígenes locales concretos y variables de entorno para la conexión.

## 5. Actividad 5: pruebas
Ejecutar `PROBAR_PRUEBAS.bat`. Debe terminar en BUILD SUCCESS. Después completar `MATRIZ_PRUEBAS.md` con los resultados realmente observados y tomar capturas.

## 6. Actividad 6: Git y documentación
En el repositorio de Semana 14, crear la rama `feature/calidad-semana16`, copiar los cambios del proyecto y registrar commits descriptivos (`feat`, `test`, `docs`). Actualizar README, subir la rama y fusionar con `main`. No subir `.env`, contraseñas, `target/` ni datos reales.

## 7. Actividad 7: despliegue
Usar el proveedor y las URLs públicas que ya se configuraron en Semana 14. Configurar las variables DB_URL, DB_USER, DB_PASSWORD y CORS_ORIGINS en el servicio cloud. Redesplegar y verificar los errores 400, 404 y 409. Si no se puede desplegar en la sesión, documentar el bloqueo y presentar la verificación local, como permite la guía.

## Evidencias que debes guardar
1. Captura de la línea base (antes) si la tienes.
2. Capturas de 400, 404 y 409 después de las mejoras.
3. Captura de BUILD SUCCESS.
4. Captura del formulario y sus mensajes de validación.
5. Matriz de pruebas, revisión de seguridad, estándares e incidencias completadas.
6. Enlaces reales de GitHub y del frontend/backend publicados.
