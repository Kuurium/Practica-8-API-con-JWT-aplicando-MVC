// Rutas de autentificacion
const express = require('express')
const router = express.Router()
const {registro, login } = require('../controllers/authController')

router.post('/registro', registro) // POST /auth/registro
router.post('/login', login)       // POST /auth/login

module.exports = router