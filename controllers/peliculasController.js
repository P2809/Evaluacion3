const conexion = require("../database/conexion");


const obtenerPeliculas = (req, res) => {

    const sql = "SELECT * FROM peliculas ORDER BY id DESC";

    conexion.query(sql, (error, resultados) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al obtener las películas",
                error
            });
        }

        res.json(resultados);

    });

};


const obtenerPelicula = (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM peliculas WHERE id=?";

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultado);

    });

};


const agregarPelicula = (req, res) => {

    const {
        titulo,
        genero,
        director,
        anio,
        descripcion,
        imagen
    } = req.body;

    const sql = `
        INSERT INTO peliculas
        (titulo,genero,director,anio,descripcion,imagen)
        VALUES (?,?,?,?,?,?)
    `;

    conexion.query(sql,
        [
            titulo,
            genero,
            director,
            anio,
            descripcion,
            imagen
        ],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Película agregada correctamente"
            });

        });

};



const actualizarPelicula = (req, res) => {

    const id = req.params.id;

    const {
        titulo,
        genero,
        director,
        anio,
        descripcion,
        imagen
    } = req.body;

    const sql = `
        UPDATE peliculas
        SET
        titulo=?,
        genero=?,
        director=?,
        anio=?,
        descripcion=?,
        imagen=?
        WHERE id=?
    `;

    conexion.query(sql,
        [
            titulo,
            genero,
            director,
            anio,
            descripcion,
            imagen,
            id
        ],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Película actualizada"
            });

        });

};


const eliminarPelicula = (req, res) => {

    const id = req.params.id;

    conexion.query(
        "DELETE FROM peliculas WHERE id=?",
        [id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Película eliminada"
            });

        });

};

module.exports = {

    obtenerPeliculas,
    obtenerPelicula,
    agregarPelicula,
    actualizarPelicula,
    eliminarPelicula

};