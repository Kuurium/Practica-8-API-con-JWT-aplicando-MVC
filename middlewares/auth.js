// Middleware: verifica que la peticion traiga un token JWT valido
const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    // El token viene en el encabezado: Authorization: Bearer TOKEN
    const encabezado = req.headers.authorization

    // 401 si no existe el encabezado o no empieza con 'Bearer '
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({mensaje: 'Falta el token de autentificacion'})
    }

    // Quitamos la palabra 'Bearer' y nos quedamos solo con el token
    const token = encabezado.split(' ')[1]

    try {
        // Si el token es falso, esta alterado o expiro, jwt.verify lanza un error
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        // Guardamos los datos del token y dejamos continuar al controlador
        req.usuario = datos
        next()
    } catch (error) {
        res.status(401).json({mensaje: 'Token invalido o expirado'})
    }
}

module.exports = verificarToken