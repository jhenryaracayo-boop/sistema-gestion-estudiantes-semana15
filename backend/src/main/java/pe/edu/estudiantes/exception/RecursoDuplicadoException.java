package pe.edu.estudiantes.exception;
/** Se utiliza cuando se intenta registrar un DNI repetido. */
public class RecursoDuplicadoException extends RuntimeException {
    public RecursoDuplicadoException(String mensaje) { super(mensaje); }
}
