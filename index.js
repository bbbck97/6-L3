const { rutas } = require("./src/routes")
const morgan = require("morgan")
const path = require("node:path")
const { engine } = require("express-handlebars")
const express = require("express")
const { automoviles } = require("./data")
const webServer = express()

// configurando handlebars
webServer.engine("handlebars", engine())
webServer.set('view engine', 'handlebars');
webServer.set('views', './views');

webServer.use(morgan('dev'))

webServer.use(express.static(path.join(__dirname, "public"))) // /home/joaquin/Documents/repos/bootcamp-45-6/modulo_6/revisando_npm/public

webServer.use(rutas)

webServer.get("/inicio", (req, res) => {
    res.render("home", {
        automoviles
    })
})

webServer.listen(4000, () => {
    console.log("El server está corriendo en http://localhost:4000/")
})