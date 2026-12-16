// URL de la API local. Cambiar si el backend utiliza otro host o puerto.
const API_URL = "http://localhost:8080/api/estudiantes";
const form = document.getElementById("formEstudiante");
const tbody = document.getElementById("tablaEstudiantes");
const messageBox = document.getElementById("mensaje");
const searchInput = document.getElementById("buscar");

// Al abrir la página, consulta los registros guardados.
document.addEventListener("DOMContentLoaded", cargarEstudiantes);
searchInput.addEventListener("input", cargarEstudiantes);

// Intercepta el formulario para decidir si registra o actualiza.
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        mostrarMensaje("Revisa los campos indicados.", "warning");
        return;
    }
    const data = obtenerDatos();
    const id = document.getElementById("estudianteId").value;
    if (id) await actualizarEstudiante(id, data);
    else await registrarEstudiante(data);
});

// Lee los campos y prepara un objeto JSON para la API.
function obtenerDatos() {
    return {
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        dni: document.getElementById("dni").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        edad: Number(document.getElementById("edad").value)
    };
}

// Muestra mensajes usando textContent para no interpretar etiquetas HTML.
function mostrarMensaje(texto, tipo) {
    const alert = document.createElement("div");
    alert.className = `alert alert-${tipo} py-2`;
    alert.textContent = texto;
    messageBox.replaceChildren(alert);
}

// Lee el mensaje uniforme que devuelve el manejador de excepciones.
async function leerError(response) {
    try {
        const error = await response.json();
        return error.detalles ? Object.values(error.detalles).join(". ") : (error.mensaje || "Ocurrió un error.");
    } catch { return "El servidor devolvió una respuesta no reconocida."; }
}

// Consulta y dibuja la tabla. createElement/textContent reducen el riesgo XSS.
async function cargarEstudiantes() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("No se pudo consultar la API.");
        const students = await response.json();
        document.getElementById("totalEstudiantes").textContent = students.length;
        const filter = searchInput.value.trim().toLowerCase();
        const filtered = students.filter(s => `${s.nombres} ${s.apellidos} ${s.dni}`.toLowerCase().includes(filter));
        tbody.replaceChildren();
        if (!filtered.length) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 6; cell.className = "text-center text-secondary py-4";
            cell.textContent = "No se encontraron estudiantes.";
            row.appendChild(cell); tbody.appendChild(row); return;
        }
        filtered.forEach(s => {
            const row = document.createElement("tr");
            [s.id, `${s.nombres} ${s.apellidos}`, s.dni, s.correo, s.edad].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });
            const actions = document.createElement("td");
            const edit = document.createElement("button");
            edit.className = "action"; edit.textContent = "Editar";
            edit.addEventListener("click", () => prepararEdicion(s));
            const del = document.createElement("button");
            del.className = "action delete"; del.textContent = "Eliminar";
            del.addEventListener("click", () => eliminarEstudiante(s.id));
            actions.append(edit, del); row.appendChild(actions); tbody.appendChild(row);
        });
    } catch {
        mostrarMensaje("No se pudo conectar con el backend. Comprueba que Spring Boot esté iniciado.", "danger");
    }
}

// Envía POST para crear un nuevo estudiante.
async function registrarEstudiante(data) {
    try {
        const response = await fetch(API_URL, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data)});
        if (!response.ok) { mostrarMensaje(await leerError(response), "danger"); return; }
        mostrarMensaje("Estudiante registrado correctamente.", "success");
        limpiarFormulario(); await cargarEstudiantes();
    } catch { mostrarMensaje("No se pudo conectar con el servidor.", "danger"); }
}

// Coloca los datos elegidos en el formulario para modificarlos.
function prepararEdicion(s) {
    document.getElementById("estudianteId").value = s.id;
    ["nombres","apellidos","dni","correo","edad"].forEach(k => document.getElementById(k).value = s[k]);
    document.getElementById("tituloFormulario").textContent = "Actualizar estudiante";
    document.getElementById("btnGuardar").textContent = "Guardar cambios";
    document.getElementById("btnCancelar").hidden = false;
    document.getElementById("registro").scrollIntoView({behavior:"smooth"});
}

// Envía PUT para guardar cambios en un estudiante existente.
async function actualizarEstudiante(id, data) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {method:"PUT", headers:{"Content-Type":"application/json"}, body:JSON.stringify(data)});
        if (!response.ok) { mostrarMensaje(await leerError(response), "danger"); return; }
        mostrarMensaje("Estudiante actualizado correctamente.", "success");
        limpiarFormulario(); await cargarEstudiantes();
    } catch { mostrarMensaje("No se pudo conectar con el servidor.", "danger"); }
}

// Solicita confirmación antes de enviar DELETE.
async function eliminarEstudiante(id) {
    if (!confirm("¿Seguro que deseas eliminar este estudiante?")) return;
    try {
        const response = await fetch(`${API_URL}/${id}`, {method:"DELETE"});
        if (!response.ok) { mostrarMensaje(await leerError(response), "danger"); return; }
        mostrarMensaje("Estudiante eliminado correctamente.", "success");
        await cargarEstudiantes();
    } catch { mostrarMensaje("No se pudo conectar con el servidor.", "danger"); }
}

// Restablece el formulario y termina el modo edición.
function limpiarFormulario() {
    form.reset(); form.classList.remove("was-validated");
    document.getElementById("estudianteId").value = "";
    document.getElementById("tituloFormulario").textContent = "Registrar estudiante";
    document.getElementById("btnGuardar").textContent = "Guardar estudiante";
    document.getElementById("btnCancelar").hidden = true;
}
document.getElementById("btnCancelar").addEventListener("click", limpiarFormulario);
