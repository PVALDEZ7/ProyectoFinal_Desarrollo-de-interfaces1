const express = require("express");
const cors = require("cors");
require("dotenv").config();

const librosRoutes = require("./routes/librosRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const reservasRoutes = require("./routes/reservasRoutes");
const historialRoutes = require("./routes/historialRoutes");
const manejadorErrores = require("./middlewares/manejadorErrores");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor de biblioteca funcionando");
});

// Libros
app.use("/api/libros", librosRoutes);

// Usuarios
app.use("/api/usuarios", usuariosRoutes);

// Reservas
app.use("/api/reservas", reservasRoutes);

// Historial de préstamos
app.use("/api/historial", historialRoutes);

// Middleware de errores
app.use(manejadorErrores);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
