// ============================================
// SISTEMA DE GESTIÓN DE ESTUDIANTES
// SEMANA 15 - CRUD COMPLETO
// ============================================

// Conexión con Spring Boot: local con Live Server, Render cuando está publicado
const API_URL = ["localhost", "127.0.0.1"].includes(location.hostname)
    ? "http://localhost:8080/api/estudiantes"
    : "https://sistema-gestion-estudiantes-sesion14.onrender.com/api/estudiantes";

// Elementos del HTML
const form = document.getElementById("formEstudiante");
const tbody = document.getElementById("tablaEstudiantes");
const messageBox = document.getElementById("mensaje");
const searchInput = document.getElementById("buscar");

const totalEstudiantes = document.getElementById("totalEstudiantes");
const estudianteId = document.getElementById("estudianteId");
const tituloFormulario = document.getElementById("tituloFormulario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    cargarEstudiantes();
});

searchInput.addEventListener("input", cargarEstudiantes);

// ============================================
// OBTENER DATOS DEL FORMULARIO
// ============================================

function obtenerDatos() {
    return {
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        edad: Number(document.getElementById("edad").value),
        carrera: document.getElementById("carrera").value.trim()
    };
}

// ============================================
// MOSTRAR MENSAJES
// ============================================

function mostrarMensaje(texto, tipo) {
    const alerta = document.createElement("div");
    alerta.className = `alert alert-${tipo} py-2`;
    alerta.textContent = texto;
    messageBox.replaceChildren(alerta);
}

// ============================================
// LEER ERRORES DEL BACKEND
// ============================================

async function leerError(response) {
    try {
        const error = await response.json();

        if (error.detalles) {
            return Object.values(error.detalles).join(". ");
        }

        return error.mensaje || error.message || "Ocurrió un error.";
    } catch {
        return "No se pudo procesar la respuesta del servidor.";
    }
}

// ============================================
// LISTAR Y BUSCAR ESTUDIANTES
// ============================================

async function cargarEstudiantes() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Error al consultar estudiantes.");
        }

        const estudiantes = await response.json();

        totalEstudiantes.textContent = estudiantes.length;

        const filtro = searchInput.value.trim().toLowerCase();

        const filtrados = estudiantes.filter(e =>
            `${e.nombres} ${e.apellidos} ${e.dni} ${e.carrera || ""}`
                .toLowerCase()
                .includes(filtro)
        );

        tbody.replaceChildren();

        if (filtrados.length === 0) {
            const fila = document.createElement("tr");
            const celda = document.createElement("td");

            celda.colSpan = 7;
            celda.className = "text-center text-secondary py-4";
            celda.textContent = "No se encontraron estudiantes.";

            fila.appendChild(celda);
            tbody.appendChild(fila);
            return;
        }

        filtrados.forEach(e => {
            const fila = document.createElement("tr");

            // Datos del estudiante
            const datos = [
                e.id,
                `${e.nombres} ${e.apellidos}`,
                e.dni,
                e.correo,
                e.edad,
                e.carrera || ""
            ];

            datos.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor ?? "";
                fila.appendChild(celda);
            });

            // Botones de acciones
            const acciones = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.type = "button";
            btnEditar.className = "action";
            btnEditar.textContent = "Editar";

            btnEditar.addEventListener("click", () => {
                prepararEdicion(e);
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.type = "button";
            btnEliminar.className = "action delete";
            btnEliminar.textContent = "Eliminar";

            btnEliminar.addEventListener("click", () => {
                eliminarEstudiante(e.id);
            });

            acciones.append(btnEditar, btnEliminar);
            fila.appendChild(acciones);

            tbody.appendChild(fila);
        });

    } catch (error) {
        mostrarMensaje(
            "No se pudo conectar con el backend. Comprueba que Spring Boot esté iniciado.",
            "danger"
        );

        console.error("Error al cargar estudiantes:", error);
    }
}

// ============================================
// REGISTRAR ESTUDIANTE
// ============================================

async function registrarEstudiante(datos) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(datos)
        });

        if (!response.ok) {
            mostrarMensaje(await leerError(response), "danger");
            return;
        }

        mostrarMensaje("Estudiante registrado correctamente.", "success");

        limpiarFormulario();
        await cargarEstudiantes();

    } catch (error) {
        mostrarMensaje("No se pudo conectar con el servidor.", "danger");
        console.error(error);
    }
}

// ============================================
// PREPARAR EDICIÓN
// ============================================

function prepararEdicion(estudiante) {
    estudianteId.value = estudiante.id;

    document.getElementById("nombres").value = estudiante.nombres || "";
    document.getElementById("apellidos").value = estudiante.apellidos || "";
    document.getElementById("dni").value = estudiante.dni || "";
    document.getElementById("correo").value = estudiante.correo || "";
    document.getElementById("edad").value = estudiante.edad ?? "";
    document.getElementById("carrera").value = estudiante.carrera || "";

    tituloFormulario.textContent = "Actualizar estudiante";
    btnGuardar.textContent = "Guardar cambios";
    btnCancelar.hidden = false;

    document.getElementById("registro").scrollIntoView({
        behavior: "smooth"
    });
}

// ============================================
// ACTUALIZAR ESTUDIANTE
// ============================================

async function actualizarEstudiante(id, datos) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(datos)
        });

        if (!response.ok) {
            mostrarMensaje(await leerError(response), "danger");
            return;
        }

        mostrarMensaje("Estudiante actualizado correctamente.", "success");

        limpiarFormulario();
        await cargarEstudiantes();

    } catch (error) {
        mostrarMensaje("No se pudo conectar con el servidor.", "danger");
        console.error(error);
    }
}

// ============================================
// ELIMINAR ESTUDIANTE
// ============================================

async function eliminarEstudiante(id) {
    const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este estudiante?"
    );

    if (!confirmar) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            mostrarMensaje(await leerError(response), "danger");
            return;
        }

        mostrarMensaje("Estudiante eliminado correctamente.", "success");

        await cargarEstudiantes();

    } catch (error) {
        mostrarMensaje("No se pudo conectar con el servidor.", "danger");
        console.error(error);
    }
}

// ============================================
// LIMPIAR FORMULARIO
// ============================================

function limpiarFormulario() {
    form.reset();

    form.classList.remove("was-validated");

    estudianteId.value = "";

    tituloFormulario.textContent = "Registrar estudiante";
    btnGuardar.textContent = "Guardar estudiante";

    btnCancelar.hidden = true;
}

// ============================================
// EVENTO DEL FORMULARIO
// ============================================

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");

        mostrarMensaje(
            "Revisa los campos obligatorios antes de continuar.",
            "warning"
        );

        return;
    }

    const datos = obtenerDatos();
    const id = estudianteId.value;

    if (id) {
        await actualizarEstudiante(id, datos);
    } else {
        await registrarEstudiante(datos);
    }
});

// ============================================
// CANCELAR EDICIÓN
// ============================================

btnCancelar.addEventListener("click", () => {
    limpiarFormulario();
    messageBox.replaceChildren();
});