package pe.edu.estudiantes;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** Punto de entrada: inicia Spring Boot y todos sus componentes. */
@SpringBootApplication
public class EstudiantesApplication {
    public static void main(String[] args) {
        // Arranca el servidor y publica la API REST.
        SpringApplication.run(EstudiantesApplication.class, args);
    }
}
