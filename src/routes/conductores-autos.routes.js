const express = require("express")
const router = express.Router()
const { conductores, automoviles } = require("../../data.js")

// GET /solitos
router.get("/solitos", (req, res) => {
    const conductoresSinAuto = conductores.filter((conductor) => {
        return !automoviles.some((auto) => auto.nombre_conductor === conductor.nombre)
    })

    const autosSinConductores = automoviles.filter((auto) => {
        return !conductores.some((conductor) => auto.nombre_conductor === conductor.nombre)
    })

    res.json({ conductoresSinAuto, autosSinConductores })
    // {conductoresSinAuto: [...], autosSinConductores: [...]}
})

module.exports = {
    rutasConductoresAutos: router
}