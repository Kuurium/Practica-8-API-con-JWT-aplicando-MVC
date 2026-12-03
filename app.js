// Configuramos el DNS para que Atlas se pueda resolver en mi red
require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);
// Cargamos las variables de entorno desde el archivo .env
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Montamos las rutas (la logica esta en routes y controllers)
app.use("/productos", require("./routes/productoRoutes"));
app.use("/auth", require("./routes/authRoutes"));

// Conexion a MondoDB (la URI esta en .env)
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Conectando a MongoDB");
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error al conectar a MongoDB:", error.message);
  });
