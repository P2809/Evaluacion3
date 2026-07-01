
const mysql = require("mysql2");



const conexion = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "182728",

    database: "evaluacion3"

});

conexion.connect((error) => {

    if (error) {

        console.log("❌ Error al conectar MySQL");

        console.log(error);

        return;

    }


    console.log("--------------------------------");
    console.log("💾 MySQL conectado correctamente");
    console.log("--------------------------------");

});


module.exports = conexion;