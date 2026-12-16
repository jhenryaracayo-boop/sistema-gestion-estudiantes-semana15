package pe.edu.estudiantes.repository;
import pe.edu.estudiantes.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

/** Acceso a datos: JpaRepository proporciona las operaciones CRUD. */
public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    // Comprueba si el DNI ya está ocupado.
    boolean existsByDni(String dni);
    // En una actualización excluye el ID del propio estudiante.
    boolean existsByDniAndIdNot(String dni, Long id);
}
