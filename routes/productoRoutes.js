// Rutas de productos: solo asocian metodo + ruta con su controlador
const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas publicas
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: primero verificarToken, luego el controlador
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router