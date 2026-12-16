package pe.edu.estudiantes.exception;
/** Se utiliza cuando el ID solicitado no existe. */
public class RecursoNoEncontradoException extends RuntimeException {
    public RecursoNoEncontradoException(String mensaje) { super(mensaje); }
}
