const express = require("express")
const router = express.Router()

const { automoviles } = require("../../data.js")

router.get("/automoviles",
    (req, res) => {
        res.json(automoviles)
    }
)

router.get("/auto", (req, res) => {
    const { iniciopatente, patente } = req.query
    const patenteBuscada = patente || iniciopatente

    const autoEncontrado = automoviles.find((auto) => auto.patente === patenteBuscada)

    if (autoEncontrado) {
        const conductorAuto = conductores.find((conductor) => conductor.nombre === autoEncontrado.nombre_conductor)
        autoEncontrado.conductor = conductorAuto
    }

    res.json(autoEncontrado || {})
})

module.exports = {
    rutasAutomoviles: router
}