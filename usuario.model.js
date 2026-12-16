// Modelo: solo se encarga de las consultas a la base de datos
const db = require("../config/db");

async function buscarPorCorreo(correo) {
    // Consulta preparada: evita inyección SQL
    const [filas] = await db.execute(
        "SELECT id, nombre, correo, contrasena, rol, registro FROM usuarios WHERE correo = ?",
        [correo]
    );
    return filas[0];
}

module.exports = { buscarPorCorreo };
