const express = require("express");
const cors = require("cors");

const conexion = require("./database/conexion");

const peliculasRoutes = require("./routes/peliculas");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/peliculas", peliculasRoutes);

app.get("/", (req, res) => {
    res.send("Servidor Evaluacion3 funcionando correctamente 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});