package pe.edu.estudiantes.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "estudiantes")
public class Estudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Los nombres son obligatorios")
    @Size(min = 2, max = 60)
    @Column(nullable = false, length = 60)
    private String nombres;

    @NotBlank(message = "Los apellidos son obligatorios")
    @Size(min = 2, max = 60)
    @Column(nullable = false, length = 60)
    private String apellidos;

    @NotBlank(message = "El DNI es obligatorio")
    @Pattern(regexp = "[0-9]{8}")
    @Column(nullable = false, unique = true, length = 8)
    private String dni;

    @NotBlank(message = "El correo es obligatorio")
    @Email(message = "Correo inválido")
    @Size(max = 120)
    @Column(nullable = false, length = 120)
    private String correo;

    @Min(15)
    @Max(100)
    @Column(nullable = true)
    private Integer edad;

    // NUEVO CAMPO: CARRERA
    @Column(name = "carrera", length = 120)
    private String carrera;

    public Estudiante() {
    }

    public Estudiante(String nombres, String apellidos, String dni,
                      String correo, Integer edad) {
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.dni = dni;
        this.correo = correo;
        this.edad = edad;
    }

    public Estudiante(String nombres, String apellidos, String dni,
                      String correo, Integer edad, String carrera) {
        this(nombres, apellidos, dni, correo, edad);
        this.carrera = carrera;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombres() { return nombres; }
    public void setNombres(String nombres) { this.nombres = nombres; }

    public String getApellidos() { return apellidos; }
    public void setApellidos(String apellidos) { this.apellidos = apellidos; }

    public String getDni() { return dni; }
    public void setDni(String dni) { this.dni = dni; }

    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }

    public Integer getEdad() { return edad; }
    public void setEdad(Integer edad) { this.edad = edad; }

    public String getCarrera() { return carrera; }
    public void setCarrera(String carrera) { this.carrera = carrera; }
}