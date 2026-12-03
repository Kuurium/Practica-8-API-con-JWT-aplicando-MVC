// Modelo de Producto: define la estructura y las validaciones en MongoDB
const mongoose = require('mongoose')

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 } // obligatorio y no negativo
})

module.exports = mongoose.model('Producto', productoSchema)
