# Práctica 8 - Arquitectura MVC y autenticación con JWT

API REST de productos con Node.js, Express y MongoDB (Mongoose), organizada con la arquitectura MVC. Incluye registro e inicio de sesión de usuarios con contraseñas encriptadas (bcryptjs) y protección de rutas con JWT (jsonwebtoken).

## Estructura del proyecto

```
proyecto/
├── app.js
├── models/          Producto.js, Usuario.js
├── controllers/     productoController.js, authController.js
├── routes/          productoRoutes.js, authRoutes.js
└── middlewares/     auth.js
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con:

```
MONGODB_URI=tu_cadena_de_conexion
PORT=3000
JWT_SECRET=una_clave_larga_y_dificil_de_adivinar
```

El archivo `.env` no se sube a GitHub (está en `.gitignore`).

## Cómo ejecutar

1. `npm install`
2. `npm start`

## Endpoints

| Método | Ruta             | Acción                          | Acceso         |
|--------|------------------|---------------------------------|----------------|
| POST   | /auth/registro   | Registrar un usuario            | Público        |
| POST   | /auth/login      | Iniciar sesión