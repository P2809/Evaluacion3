let peliculas=[];

let modal;



document.addEventListener("DOMContentLoaded",()=>{


modal=new bootstrap.Modal(
document.getElementById("modal")
);


cargarPeliculas();


});





function cargarPeliculas(){


fetch("/peliculas")

.then(res=>res.json())

.then(data=>{


peliculas=data;

mostrarPeliculas();

contador();


});


}







function mostrarPeliculas(lista=peliculas){


let tabla=document.getElementById("tablaPeliculas");


tabla.innerHTML="";



lista.forEach(p=>{


tabla.innerHTML+=`


<tr>


<td>

<img 
src="${p.imagen}"
class="img-pelicula">

</td>



<td>${p.titulo}</td>


<td>${p.genero}</td>


<td>${p.anio}</td>



<td>


<button 
class="btn btn-warning btn-sm"
onclick="editar(${p.id})">

Editar

</button>



<button
class="btn btn-danger btn-sm"
onclick="eliminar(${p.id})">

Eliminar

</button>



</td>


</tr>


`;

});


}






function contador(){


fetch("/peliculas/contador")

.then(res=>res.json())

.then(data=>{


document.getElementById("contador").innerHTML=data.total;


});


}






function nuevo(){


limpiar();

modal.show();


}






function guardar(){


if(!validarFormulario())return;



let id=document.getElementById("id").value;



let pelicula={


titulo:titulo.value,

genero:genero.value,

anio:anio.value,

descripcion:descripcion.value,

imagen:imagen.value


};





fetch(

id?"/peliculas/"+id:"/peliculas",

{


method:id?"PUT":"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(pelicula)


}

)


.then(()=>{


modal.hide();

cargarPeliculas();


});


}







function editar(id){


let p=peliculas.find(x=>x.id==id);


window.id.value=p.id;

titulo.value=p.titulo;

genero.value=p.genero;

anio.value=p.anio;

descripcion.value=p.descripcion;

imagen.value=p.imagen;



modal.show();


}







function eliminar(id){


if(confirm("Eliminar?")){


fetch("/peliculas/"+id,{

method:"DELETE"

})

.then(()=>cargarPeliculas());


}



}







function limpiar(){


id.value="";

titulo.value="";

genero.value="";

anio.value="";

descripcion.value="";

imagen.value="";


}