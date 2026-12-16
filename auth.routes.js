// Router: une cada URL con su función del controlador
const express = require("express");
const controlador = require("../controllers/auth.controller");

const router = express.Router();

router.post("/login", controlador.login);
router.get("/verificar", controlador.verificar);
router.post("/logout", controlador.logout);

module.exports = router;
