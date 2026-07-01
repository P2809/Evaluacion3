const express = require("express");
const cors = require("cors");
const path = require("path");

const conexion = require("./database/conexion");
const peliculasRoutes = require("./routes/peliculas");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.use(express.static("public"));

app.use("/peliculas", peliculasRoutes);

app.get("/",(req,res)=>{

    res.sendFile(path.join(__dirname,"views","index.html"));

});

app.listen(3000,()=>{

    console.log("Servidor ejecutándose en puerto 3000");

});