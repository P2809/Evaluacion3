const contenedor = document.getElementById("contenedorPeliculas");

const URL = "http://localhost:3000/peliculas";

// Cargar películas
async function cargarPeliculas() {

    try {

        const respuesta = await fetch(URL);

        const peliculas = await respuesta.json();

        mostrarPeliculas(peliculas);

    } catch (error) {

        console.error(error);

    }

}

// Mostrar películas
function mostrarPeliculas(peliculas) {

    contenedor.innerHTML = "";

    peliculas.forEach(pelicula => {

        contenedor.innerHTML += `

        <div class="col-lg-4 col-md-6 mb-4">

            <div class="card shadow h-100">

                <img src="${pelicula.imagen}" class="card-img-top">

                <div class="card-body">

                    <h4>${pelicula.titulo}</h4>

                    <span class="badge bg-primary">
                        ${pelicula.genero}
                    </span>

                    <p class="mt-3">
                        <strong>Director:</strong>
                        ${pelicula.director}
                    </p>

                    <p>
                        <strong>Año:</strong>
                        ${pelicula.anio}
                    </p>

                    <p>
                        ${pelicula.descripcion}
                    </p>

                </div>

                <div class="card-footer d-flex justify-content-between">

                    <button
                        class="btn btn-warning btnEditar"
                        data-id="${pelicula.id}">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger btnEliminar"
                        data-id="${pelicula.id}">

                        Eliminar

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

cargarPeliculas();