const express = require("express");

const router = express.Router();

const peliculasController = require("../controllers/peliculasController");

// Obtener todas
router.get("/", peliculasController.obtenerPeliculas);

// Obtener una
router.get("/:id", peliculasController.obtenerPelicula);

// Crear
router.post("/", peliculasController.agregarPelicula);

// Editar
router.put("/:id", peliculasController.actualizarPelicula);

// Eliminar
router.delete("/:id", peliculasController.eliminarPelicula);

module.exports = router;