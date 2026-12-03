// Controlador de productos: logica de cada operacion
const Producto = require('../models/Producto')

// Responde 400 si el error es de validacion o de id invalido; 500 si es otro
function manejarError(res, error, mensaje400) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({mensaje: mensaje400})
    }
    res.status(500).json({ mensaje: 'Error del servidor' })
    }

    // GET - Listar todos los productos
    const obtenerProductos = async (req, res) => {
        try {
            const productos = await Producto.find()
            res.json(productos)
        } catch (error) {
            res.status(500).json({mensaje: 'Error del servidor'})
        }
    }

    // GET - Obtener producto por id
    const obtenerProducto = async (req, res) => {
        try {
            const producto = await Producto.findById(req.params.id)


            // Si no existe, 404
            if (!producto) {
                return res.status(404).json({mensaje: 'Producto no encontrado'})
            }

            res.json(producto)
        } catch (error) {
            // Formato de id invalido
            manejarError(res, error, 'Id no valido')
        }
    }


    // POST - Crear un nuevo producto
    const crearProducto = async (req, res) => {
        try {
            const {nombre, descripcion, precio} = req.body

            // Mongoose valida los campos obligatorios y el precio no negativo
            const nuevoProducto = await Producto.create({nombre, descripcion, precio})

            res.status(201).json(nuevoProducto)
        } catch (error) {
            manejarError(res, error, 'Los campos nombre, descripcion y precio son obligatorios (precio no negativo')
        }
    }
    

    // PUT - Actualizar un producto existente
    const actualizarProducto = async (req, res) => {
        try {
            const {nombre, descripcion, precio} = req.body

            // En las actualizaciones Mongoose no existe los campos ausentes,
            // por eso verificamos manualmente (precio 0 es valido)
            if (!nombre || !descripcion || !precio === undefined || precio === null || precio === '') {
                return res.status(400).json({mensaje: 'Los campos, descripcion y precio son obligatorios'})
            }

            const productoActualizado = await Producto.findByIdAndUpdate(
                req.params.id,
                {nombre, descripcion, precio},
                {new: true, runValidators: true} // devuelve el nuevo y valida
            )

            // Si no existe, 404
            if(!productoActualizado) {
                return res.status(404).json({mensaje: 'Producto no encontrado'})
            }

            res.status(200).json(productoActualizado)
        } catch (error) {
            manejarError(res, error, 'Datos o id no validos')
        }
    }


    // DELETE - Eliminar un producto
    const eliminarProducto = async (req, res) => {
        try {
            const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // Si no existe, 404
        if(!productoEliminado){
            return res.status(404).json({mensaje: 'Producto no encontrado'})
        }
        
        // Mensaje de confirmacion y datos del producto eliminado
        res.json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
        } catch (error) {
            manejarError(res, error, 'id no valida')
        }
    }

module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}