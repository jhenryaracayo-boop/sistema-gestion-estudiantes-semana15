package pe.edu.estudiantes.controller;
import pe.edu.estudiantes.entity.Estudiante;
import pe.edu.estudiantes.exception.*;
import pe.edu.estudiantes.service.EstudianteService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import java.util.List;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/** Pruebas HTTP del controlador: MockMvc simula peticiones sin conectarse a MySQL. */
@WebMvcTest(EstudianteController.class)
@Import(GlobalExceptionHandler.class)
class EstudianteControllerTest {
    @Autowired private MockMvc mockMvc;
    @MockBean private EstudianteService service;
    private static final String VALIDO=""" 
      {"nombres":"Ana","apellidos":"Quispe","dni":"12345678","correo":"ana@correo.com","edad":20}
      """;

    @Test void listar_devuelve200() throws Exception {
        when(service.listar()).thenReturn(List.of());
        mockMvc.perform(get("/api/estudiantes")).andExpect(status().isOk());
    }
    @Test void crearValido_devuelve201() throws Exception {
        when(service.crear(any(Estudiante.class))).thenReturn(new Estudiante("Ana","Quispe","12345678","ana@correo.com",20));
        mockMvc.perform(post("/api/estudiantes").contentType(MediaType.APPLICATION_JSON).content(VALIDO))
                .andExpect(status().isCreated());
    }
    @Test void dniInvalido_devuelve400() throws Exception {
        mockMvc.perform(post("/api/estudiantes").contentType(MediaType.APPLICATION_JSON).content(VALIDO.replace("12345678","abc")))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.detalles.dni").exists());
    }
    @Test void correoInvalido_devuelve400() throws Exception {
        mockMvc.perform(post("/api/estudiantes").contentType(MediaType.APPLICATION_JSON).content(VALIDO.replace("ana@correo.com","mal-correo")))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.detalles.correo").exists());
    }
    @Test void edadInvalida_devuelve400() throws Exception {
        mockMvc.perform(post("/api/estudiantes").contentType(MediaType.APPLICATION_JSON).content(VALIDO.replace("20","5")))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.detalles.edad").exists());
    }
    @Test void idInexistente_devuelve404() throws Exception {
        when(service.obtenerPorId(9999L)).thenThrow(new RecursoNoEncontradoException("No existe el estudiante"));
        mockMvc.perform(get("/api/estudiantes/9999")).andExpect(status().isNotFound());
    }
    @Test void dniDuplicado_devuelve409() throws Exception {
        when(service.crear(any(Estudiante.class))).thenThrow(new RecursoDuplicadoException("DNI duplicado"));
        mockMvc.perform(post("/api/estudiantes").contentType(MediaType.APPLICATION_JSON).content(VALIDO))
                .andExpect(status().isConflict());
    }
}
