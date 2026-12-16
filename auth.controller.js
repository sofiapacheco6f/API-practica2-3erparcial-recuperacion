// Controlador: la lógica del inicio de sesión
const bcrypt = require("bcryptjs");
const Usuario = require("../models/usuario.model");

async function login(req, res) {
    const { correo, contrasena } = req.body || {};

    if (typeof correo !== "string" || typeof contrasena !== "string" || !correo.trim() || !contrasena) {
        return res.status(400).json({ ok: false, mensaje: "Ingresa correo y contraseña" });
    }

    try {
        const usuario = await Usuario.buscarPorCorreo(correo.trim());

        if (!usuario || !(await bcrypt.compare(contrasena, usuario.contrasena))) {
            return res.status(401).json({ ok: false, mensaje: "Correo o contraseña incorrectos" });
        }

        // Cambia el ID de sesión al autenticarse
        req.session.regenerate((error) => {
            if (error) {
                return res.status(500).json({ ok: false, mensaje: "No se pudo crear la sesión" });
            }

            // Variables de sesión
            req.session.usuarioId = usuario.id;
            req.session.nombre = usuario.nombre;
            req.session.correo = usuario.correo;
            req.session.rol = usuario.rol;
            req.session.registro = usuario.registro;

            res.json({ ok: true, mensaje: "Bienvenido" });
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ ok: false, mensaje: "Error al consultar la base de datos" });
    }
}

function verificar(req, res) {
    if (!req.session.usuarioId) {
        return res.status(401).json({ ok: false, mensaje: "No has iniciado sesión" });
    }

    const { nombre, correo, rol, registro } = req.session;
    res.json({ ok: true, nombre, correo, rol, registro });
}

function logout(req, res) {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({ ok: false, mensaje: "No se pudo cerrar la sesión" });
        }

        res.clearCookie("connect.sid");
        res.json({ ok: true, mensaje: "Sesión cerrada" });
    });
}

module.exports = { login, verificar, logout };
