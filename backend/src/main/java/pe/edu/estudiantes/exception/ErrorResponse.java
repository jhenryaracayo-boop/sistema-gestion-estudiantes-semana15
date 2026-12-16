package pe.edu.estudiantes.exception;
import java.time.LocalDateTime;
import java.util.Map;
/** Formato uniforme de error que devuelve la API al cliente. */
public record ErrorResponse(LocalDateTime fecha, int estado, String error, String mensaje, Map<String,String> detalles) {}
