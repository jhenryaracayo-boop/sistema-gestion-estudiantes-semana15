package pe.edu.estudiantes.service;
import pe.edu.estudiantes.entity.Estudiante;
import pe.edu.estudiantes.exception.*;
import pe.edu.estudiantes.repository.EstudianteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

/** Capa de negocio: aplica reglas antes de consultar, crear, editar o eliminar. */
@Service
@Transactional
public class EstudianteService {
    private final EstudianteRepository repository;
    public EstudianteService(EstudianteRepository repository){this.repository=repository;}

    @Transactional(readOnly=true)
    public List<Estudiante> listar(){return repository.findAll();}

    @Transactional(readOnly=true)
    public Estudiante obtenerPorId(Long id){
        return repository.findById(id).orElseThrow(()->new RecursoNoEncontradoException("No existe un estudiante con el ID "+id));
    }

    // No permite que dos estudiantes compartan el mismo DNI.
    public Estudiante crear(Estudiante e){
        if(repository.existsByDni(e.getDni())) throw new RecursoDuplicadoException("Ya existe un estudiante con ese DNI.");
        return repository.save(e);
    }

    public Estudiante actualizar(Long id,Estudiante datos){
        Estudiante actual=obtenerPorId(id);
        if(repository.existsByDniAndIdNot(datos.getDni(),id)) throw new RecursoDuplicadoException("Otro estudiante ya tiene ese DNI.");
        actual.setNombres(datos.getNombres()); actual.setApellidos(datos.getApellidos());
        actual.setDni(datos.getDni()); actual.setCorreo(datos.getCorreo()); actual.setEdad(datos.getEdad());
        return repository.save(actual);
    }

    public void eliminar(Long id){repository.delete(obtenerPorId(id));}
}
