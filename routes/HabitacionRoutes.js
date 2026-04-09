const express = require('express');
const router = express.Router();

const habitacionController = require('../controllers/HabitacionController');

//endpoints para las habitaciones, se definen las rutas para obtener todas las habitaciones y para crear una nueva habitación, cada ruta está asociada a una función del controlador que se encargará de manejar la lógica de negocio correspondiente a cada operación. Luego se exporta el router para que pueda ser utilizado en el archivo principal de la aplicación (app.js) donde se integran todas las rutas.
router.get("/", habitacionController.obtenerTodasLasHabitaciones);
router.post("/", habitacionController.crearHabitacion);


module.exports = router;

