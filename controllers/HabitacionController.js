
//son los llamados a las funciones que se encuentran en el modelo,
//  es decir, es el puente entre el modelo y las rutas, aqui se hace la logica de negocio, es decir, se reciben los datos del cliente, se procesan y se envian al modelo para que se realice la consulta a la base de datos, luego se recibe la respuesta del modelo y se envia al cliente.

const conexion = require('../config/db');
const Habitacion = require('../models/Habitacion');


// Controlador para crear una nueva habitación

exports.crearHabitacion = (req, res) => {
    const { numero, tipo, precio } = req.body;
    const nuevaHabitacion = new Habitacion(numero, tipo, precio);

    //esta es la consulta SQL para insertar una nueva habitación en la base de datos, se utilizan los valores de la nueva habitación creada a partir de los datos recibidos del cliente. Luego se ejecuta la consulta y se maneja la respuesta, si hay un error se devuelve un mensaje de error al cliente, si la inserción es exitosa se devuelve un mensaje de éxito junto con el ID de la nueva habitación creada.
    const sql = "INSERT INTO habitaciones (numero, tipo, precio, disponible) VALUES (?, ?, ?, ?)";

    conexion.query(sql,[
        nuevaHabitacion.numero, 
        nuevaHabitacion.tipo, 
        nuevaHabitacion.precio, 
        nuevaHabitacion.disponible
       ], (err, result) => { if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Error al crear la habitación' });
        }
        res.status(201).json({ message: 'Habitación creada exitosamente', habitacionId: result.insertId });
    });
};
    




// Controlador para obtener todas las habitaciones
exports.obtenerTodasLasHabitaciones = (req, res) => {
    //consulta SQL para obtener todas las habitaciones de la base de datos, se ejecuta la consulta y se maneja la respuesta, si hay un error se devuelve un mensaje de error al cliente, si la consulta es exitosa se devuelve un JSON con los resultados obtenidos.
    conexion.query("SELECT * FROM  habitaciones;", (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Error al obtener las habitaciones' });
        }
        res.json(results);
    });
};