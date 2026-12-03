// Controlador de autenticacion: logica de registro y login
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro
const registro = async (req, res) => {
    try {
        const {nombre, email, password} = req.body

        // 400 si falta alguno de los tres campos
        if (!nombre || !email || !password) {
            return res.status(400).json({mensaje: 'Los campos nombre, email y password son obligatorios'}
            )
        }

        // 409 si ya existe un usuario con ese email
        const usuarioExistente = await Usuario.findOne({email})
        if (usuarioExistente) {
            return res.status(409).json({mensaje: 'Ya existe un usuario con ese email'})
        }

        // Encriptamos lla contraseña (el numero 10 es el nivel de seguridad del hash)
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // Guardamos el usuario con la contraseña encriptada
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // 201: respondemos SIN la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error del servidor'})
    }
}

// POST /auth/login
const login = async (req, res) => {
    try {
        const { email, password} = req.body
        
        // 400 si falta alguno
        if (!email || !password) {
            return res.status(400).json({mensaje: 'Los campo email y password son obligatorios'})
        }

        // Buscamos el usuario por email
        const usuario = await Usuario.findOne({email})

        // Si no existe: 401 (mismo mensaje si la clave es incorrecta)
        if (!usuario){
            return res.status(401).json({mensaje: 'Credenciales invalidas'})
        }

        // Comparamos la contraseña escrita con el hash guardaado
        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({mensaje: 'Credenciales invalidas'})
        }

        // Credenciales correctas: creamos el token con el id del usuario, valido 1 hora
        const token = jwt.sign(
            {id: usuario._id},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        )

        // 200: token y datos del usuario (sin contraseña)
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({mensaje: 'Error del servidor'})
    }
}

module.exports = {registro, login}