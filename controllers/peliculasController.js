const conexion = require("../database/conexion");


const obtenerPeliculas = (req, res) => {

    const sql = "SELECT * FROM peliculas ORDER BY id DESC";

    conexion.query(sql, (error, resultados) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);

    });

};

module.exports = {
    obtenerPeliculas
};