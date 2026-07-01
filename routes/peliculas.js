// ==================================
// RUTAS DE PELICULAS
// ==================================

const express = require("express");

const router = express.Router();


// Importar controlador

const peliculasController = require("../controllers/peliculasController");


router.get(
    "/",
    peliculasController.listar
);



router.get(
    "/buscar/:texto",
    peliculasController.buscar
);


router.get(
    "/contador",
    peliculasController.contador
);


router.post(
    "/",
    peliculasController.agregar
);


router.put(
    "/:id",
    peliculasController.editar
);



router.delete(
    "/:id",
    peliculasController.eliminar
);


module.exports = router;