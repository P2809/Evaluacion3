// ===============================
// IMPORTACIONES
// ===============================

const express = require("express");
const path = require("path");

const app = express();


// ===============================
// CONFIGURACIONES
// ===============================

const PORT = 3000;


// Motor de vistas
app.set("view engine", "html");
app.engine("html", require("ejs").renderFile);


// Carpeta pública
app.use(express.static(path.join(__dirname, "public")));


// Permitir JSON
app.use(express.json());


// Datos enviados desde formularios
app.use(express.urlencoded({ extended: true }));


// ===============================
// RUTAS
// ===============================

const peliculasRoutes = require("./routes/peliculas");

app.use("/peliculas", peliculasRoutes);


// Página principal
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "index.html")
    );

});


// ===============================
// MANEJO DE ERRORES
// ===============================

app.use((req, res) => {

    res.status(404).send(`
        <h1>Error 404</h1>
        <p>Página no encontrada</p>
    `);

});


// ===============================
// INICIAR SERVIDOR
// ===============================

app.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("🎬 Evaluacion3 iniciado");
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    console.log(`🌎 http://localhost:${PORT}`);
    console.log("--------------------------------");

});