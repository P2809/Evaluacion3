// --- 1. SELECCIÓN DE ELEMENTOS DEL DOM ---
const contenedor = document.getElementById("contenedorPeliculas");
const formulario = document.getElementById("formPelicula");
const URL = "http://localhost:3000/peliculas";

// --- 2. FUNCIONES ---

// Cargar películas desde el backend
async function cargarPeliculas() {
    try {
        const respuesta = await fetch(URL);
        if (!respuesta.ok) throw new Error("Error al obtener las películas");
        
        const peliculas = await respuesta.json();
        mostrarPeliculas(peliculas);
    } catch (error) {
        console.error("Error en cargarPeliculas:", error);
    }
}

// Mostrar películas en el HTML
function mostrarPeliculas(peliculas) {
    contenedor.innerHTML = ""; // Limpiamos el contenedor

    peliculas.forEach(pelicula => {
        contenedor.innerHTML += `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card shadow h-100">
                <img src="${pelicula.imagen}" class="card-img-top" alt="${pelicula.titulo}">
                <div class="card-body">
                    <h4>${pelicula.titulo}</h4>
                    <span class="badge bg-primary">${pelicula.genero}</span>
                    <p class="mt-3"><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.anio}</p>
                    <p>${pelicula.descripcion}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-warning btnEditar" data-id="${pelicula.id}">Editar</button>
                    <button class="btn btn-danger btnEliminar" data-id="${pelicula.id}">Eliminar</button>
                </div>
            </div>
        </div>
        `;
    });
}

// --- 3. EVENTOS Y EJECUCIÓN INICIAL (SIEMPRE AL FINAL) ---

// Evento para registrar una película
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nuevaPelicula = {
        titulo: document.getElementById("titulo").value,
        genero: document.getElementById("genero").value,
        director: document.getElementById("director").value,
        anio: document.getElementById("anio").value, // Ojo con la 'ñ' en tu base de datos
        imagen: document.getElementById("imagen").value,
        descripcion: document.getElementById("descripcion").value
    };

    try {
        const respuesta = await fetch(URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevaPelicula)
        });

        if (respuesta.ok) {
            formulario.reset(); // Limpia el formulario solo si se guardó con éxito
            
            // Cerrar el modal de Bootstrap de forma segura
            const modalElement = document.getElementById("modalPelicula");
            const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
            modal.hide();

            cargarPeliculas(); // Recargar la lista
        } else {
            alert("No se pudo guardar la película. Verifica el servidor.");
        }
    } catch (error) {
        console.error("Error al enviar el formulario:", error);
        alert("Ocurrió un error de red al intentar conectar con el servidor.");
    }
});

// Al cargar el script, ejecutamos la primera consulta
cargarPeliculas();