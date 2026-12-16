package pe.edu.estudiantes.controller;
import pe.edu.estudiantes.entity.Estudiante;
import pe.edu.estudiantes.service.EstudianteService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/** Define las rutas HTTP que consume el frontend. @Valid activa Bean Validation. */
@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {
    private final EstudianteService service;
    public EstudianteController(EstudianteService service){this.service=service;}

    // GET: devuelve todos los estudiantes.
    @GetMapping public ResponseEntity<List<Estudiante>> listar(){return ResponseEntity.ok(service.listar());}
    // GET por ID: devuelve 404 si no existe.
    @GetMapping("/{id}") public ResponseEntity<Estudiante> obtener(@PathVariable Long id){return ResponseEntity.ok(service.obtenerPorId(id));}
    // POST: valida el cuerpo y crea el registro con HTTP 201.
    @PostMapping public ResponseEntity<Estudiante> crear(@Valid @RequestBody Estudiante e){return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(e));}
    // PUT: valida los datos y actualiza el estudiante.
    @PutMapping("/{id}") public ResponseEntity<Estudiante> actualizar(@PathVariable Long id,@Valid @RequestBody Estudiante e){return ResponseEntity.ok(service.actualizar(id,e));}
    // DELETE: elimina el registro y devuelve HTTP 204.
    @DeleteMapping("/{id}") public ResponseEntity<Void> eliminar(@PathVariable Long id){service.eliminar(id);return ResponseEntity.noContent().build();}
}
