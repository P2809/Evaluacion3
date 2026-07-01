const express = require("express");
const cors = require("cors");
const conexion = require("./database/conexion");

const app = express();

// --- 1. Middlewares ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- 2. Rutas ---
app.get("/", (req, res) => {
    res.send("Servidor Evaluacion3 funcionando correctamente 🚀");
});

app.get("/peliculas", (req, res) => {
    conexion.query("SELECT * FROM peliculas", (error, resultados) => {
        if (error) {
            // Logueamos el error real en la consola del servidor para ti
            console.error("Error en la base de datos:", error); 
            
            // Al cliente le respondemos con algo seguro y limpio
            return res.status(500).json({ 
                mensaje: "Error interno del servidor al obtener las películas" 
            });
        }

        res.json(resultados);
    });
});

// --- 3. Inicialización del Servidor (SIEMPRE AL FINAL) ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});