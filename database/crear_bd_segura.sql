-- Script no destructivo: no elimina bases, tablas ni registros.
CREATE DATABASE IF NOT EXISTS bd_estudiantes
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bd_estudiantes;

-- Solo crea la tabla si no existe. Si ya existe, no la reemplaza.
CREATE TABLE IF NOT EXISTS estudiantes (
  id BIGINT NOT NULL AUTO_INCREMENT,
  nombres VARCHAR(60) NOT NULL,
  apellidos VARCHAR(60) NOT NULL,
  dni VARCHAR(8) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  edad INT NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uk_estudiantes_dni (dni)
);
