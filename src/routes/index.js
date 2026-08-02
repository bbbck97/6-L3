const express = require("express")
const router = express.Router()

const { rutasConductores } = require("./conductores.routes.js");
const { rutasAutomoviles } = require("./automoviles.routes.js");
const {rutasConductoresAutos} = require("./conductores-autos.routes.js")

router.use(rutasAutomoviles)
router.use(rutasConductores)
router.use(rutasConductoresAutos)

module.exports = {
    rutas: router
}