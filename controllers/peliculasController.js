// ==================================
// CONTROLADOR DE PELICULAS
// ==================================

const db = require("../database/conexion");



// ==================================
// LISTAR
// ==================================

exports.listar = (req,res)=>{


const sql=`
SELECT *
FROM peliculas
ORDER BY id DESC
`;



db.query(sql,(error,resultados)=>{


if(error){

return res.status(500).json(error);

}


res.json(resultados);


});


};






// ==================================
// BUSCAR
// ==================================

exports.buscar=(req,res)=>{


const texto=req.params.texto;


const sql=`

SELECT *
FROM peliculas
WHERE titulo LIKE ?
OR genero LIKE ?

`;



const valor=`%${texto}%`;



db.query(
sql,
[
valor,
valor
],
(error,resultados)=>{


if(error){

return res.status(500).json(error);

}


res.json(resultados);


});


};







// ==================================
// AGREGAR
// ==================================

exports.agregar=(req,res)=>{


const {

titulo,
genero,
anio,
descripcion,
imagen

}=req.body;




const sql=`

INSERT INTO peliculas
(
titulo,
genero,
anio,
descripcion,
imagen
)

VALUES
(?,?,?,?,?)

`;



db.query(
sql,
[
titulo,
genero,
anio,
descripcion,
imagen
],

(error)=>{


if(error){

return res.status(500).json(error);

}



res.json({

mensaje:"Película agregada correctamente"

});



});



};








// ==================================
// EDITAR
// ==================================

exports.editar=(req,res)=>{


const id=req.params.id;



const {

titulo,
genero,
anio,
descripcion,
imagen

}=req.body;




const sql=`

UPDATE peliculas SET

titulo=?,
genero=?,
anio=?,
descripcion=?,
imagen=?

WHERE id=?

`;





db.query(
sql,
[
titulo,
genero,
anio,
descripcion,
imagen,
id
],

(error)=>{


if(error){

return res.status(500).json(error);

}



res.json({

mensaje:"Película modificada"

});



});


};









// ==================================
// ELIMINAR
// ==================================

exports.eliminar=(req,res)=>{


const id=req.params.id;


db.query(

"DELETE FROM peliculas WHERE id=?",

[id],

(error)=>{


if(error){

return res.status(500).json(error);

}


res.json({

mensaje:"Película eliminada"

});


});


};









// ==================================
// CONTADOR
// ==================================

exports.contador=(req,res)=>{


db.query(

"SELECT COUNT(*) AS total FROM peliculas",

(error,resultado)=>{


if(error){

return res.status(500).json(error);

}


res.json(resultado[0]);


});


};