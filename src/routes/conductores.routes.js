const express = require("express")
const router = express.Router()

const { conductores } = require("../../data.js")

// GET /conductores
router.get("/conductores",
    (req, res) => {
        res.json(conductores)
    }
)

// GET /conductoressinauto
router.get("/conductoressinauto", (req, res) => {
    const conductoresSinAuto = conductores.filter((conductor) => {
        return !automoviles.some((auto) => auto.nombre_conductor === conductor.nombre)
    })

    res.json(conductoresSinAuto)
})

module.exports = {
    rutasConductores: router
}