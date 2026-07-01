const anioActual = new Date().getFullYear();

function mostrarError(input, mensaje) {

    input.classList.remove("is-valid");

    input.classList.add("is-invalid");

    input.nextElementSibling.textContent = mensaje;

}

function mostrarCorrecto(input) {

    input.classList.remove("is-invalid");

    input.classList.add("is-valid");

    input.nextElementSibling.textContent = "";

}

function validarFormulario() {

    let valido = true;

    const titulo = document.getElementById("titulo");
    const genero = document.getElementById("genero");
    const director = document.getElementById("director");
    const anio = document.getElementById("anio");
    const imagen = document.getElementById("imagen");
    const descripcion = document.getElementById("descripcion");

    // Título
    if (titulo.value.trim().length < 2) {

        mostrarError(titulo, "Ingrese un título válido.");

        valido = false;

    } else {

        mostrarCorrecto(titulo);

    }

    // Género
    if (genero.value.trim() == "") {

        mostrarError(genero, "Seleccione un género.");

        valido = false;

    } else {

        mostrarCorrecto(genero);

    }

    // Director
    if (director.value.trim().length < 3) {

        mostrarError(director, "Nombre demasiado corto.");

        valido = false;

    } else {

        mostrarCorrecto(director);

    }

    // Año
    if (anio.value < 1900 || anio.value > anioActual) {

        mostrarError(anio, "Año incorrecto.");

        valido = false;

    } else {

        mostrarCorrecto(anio);

    }

    // Imagen
    if (!imagen.value.startsWith("http")) {

        mostrarError(imagen, "Debe ingresar una URL.");

        valido = false;

    } else {

        mostrarCorrecto(imagen);

    }

    // Descripción
    if (descripcion.value.trim().length < 10) {

        mostrarError(descripcion, "Debe contener al menos 10 caracteres.");

        valido = false;

    } else {

        mostrarCorrecto(descripcion);

    }

    return valido;

}