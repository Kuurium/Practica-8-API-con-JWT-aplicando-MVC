# Práctica 7 - API de productos con MongoDB

## Configuración

Crea un archivo `.env` en la raíz del proyecto con:

```
MONGODB_URI=tu_cadena_de_conexion
PORT=3000
```

## Cómo ejecutar

1. `npm install`
3. `npm start`

## Endpoints

| Método | Ruta           | Acción                    |
|--------|----------------|---------------------------|
| GET    | /productos     | Listar productos          |
| GET    | /productos/:id | Obtener producto por id   |
| POST   | /productos     | Crear producto            |
| PUT    | /productos/:id | Actualizar producto       |
| DELETE | /productos/:id | Eliminar producto         |
