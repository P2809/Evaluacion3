// ==================================
// VALIDACIONES DEL FORMULARIO
// ==================================


function validarFormulario(){



    const titulo = document.getElementById("titulo").value.trim();

    const genero = document.getElementById("genero").value.trim();

    const anio = document.getElementById("anio").value.trim();

    const descripcion = document.getElementById("descripcion").value.trim();





    // VALIDAR TITULO

    if(titulo === ""){


        mostrarMensaje(
            "El título es obligatorio"
        );


        return false;

    }





    // VALIDAR GENERO

    if(genero === ""){


        mostrarMensaje(
            "El género es obligatorio"
        );


        return false;

    }







    // VALIDAR AÑO


    if(anio === "" || isNaN(anio)){


        mostrarMensaje(
            "Ingrese un año válido"
        );


        return false;

    }






    if(anio < 1900 || anio > new Date().getFullYear()){



        mostrarMensaje(
            "Año fuera de rango"
        );


        return false;

    }






    return true;



}








// ==================================
// MENSAJE TOAST
// ==================================


function mostrarMensaje(texto){


    const toast = document.getElementById("toast");


    toast.querySelector(".toast-body").innerHTML = texto;



    const mensaje = new bootstrap.Toast(toast);


    mensaje.show();



}