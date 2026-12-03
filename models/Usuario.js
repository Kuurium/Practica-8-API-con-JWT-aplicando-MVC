// Modelo de Usuario: define como se guardan los usuarios en MongoDB
const mongoose = require('mongoose')

const usuarioSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    email: {type: String, required: true, unique: true},  // unique: no se repite el correo
    password: {type: String, required: true}  // aqui se guarda la contraseña ya encriptada
})

module.exports = mongoose.model('Usuario', usuarioSchema)