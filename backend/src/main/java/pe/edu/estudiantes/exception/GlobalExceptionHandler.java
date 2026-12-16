package pe.edu.estudiantes.exception;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

/** Centraliza errores y evita exponer trazas internas al navegador. */
@RestControllerAdvice
public class GlobalExceptionHandler {
    private static final Logger log=LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // Devuelve HTTP 400 y el detalle de cada campo inválido.
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> validacion(MethodArgumentNotValidException ex) {
        Map<String,String> detalles=new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(e->detalles.put(e.getField(),e.getDefaultMessage()));
        return construir(HttpStatus.BAD_REQUEST,"Datos inválidos",detalles);
    }
    // Devuelve HTTP 404 cuando no se encuentra un estudiante.
    @ExceptionHandler(RecursoNoEncontradoException.class)
    public ResponseEntity<ErrorResponse> noEncontrado(RecursoNoEncontradoException ex) {
        return construir(HttpStatus.NOT_FOUND,ex.getMessage(),null);
    }
    // Devuelve HTTP 409 para conflictos como DNI duplicado.
    @ExceptionHandler(RecursoDuplicadoException.class)
    public ResponseEntity<ErrorResponse> duplicado(RecursoDuplicadoException ex) {
        return construir(HttpStatus.CONFLICT,ex.getMessage(),null);
    }
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> integridad(DataIntegrityViolationException ex) {
        return construir(HttpStatus.CONFLICT,"El registro entra en conflicto con un dato existente.",null);
    }
    // El detalle técnico se registra en el servidor, no se muestra al usuario.
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> interno(Exception ex) {
        log.error("Error interno no controlado",ex);
        return construir(HttpStatus.INTERNAL_SERVER_ERROR,"Ocurrió un error interno. Intente nuevamente.",null);
    }
    private ResponseEntity<ErrorResponse> construir(HttpStatus status,String mensaje,Map<String,String> detalles) {
        return ResponseEntity.status(status).body(new ErrorResponse(LocalDateTime.now(),status.value(),status.getReasonPhrase(),mensaje,detalles));
    }
}
