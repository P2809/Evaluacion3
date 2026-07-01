const mysql = require("mysql2");

// Crear conexión
const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "182728",
    database: "Evaluacion3"
});

// Conectar
conexion.connect((error) => {
    if (error) {
        console.log("Error al conectar a MySQL");
        console.log(error);
        return;
    }

    console.log("✅ Base de datos conectada correctamente");
});

module.exports = conexion;