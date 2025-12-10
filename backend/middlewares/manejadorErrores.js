const manejadorErrores = (err, req, res, next) => {
  console.error("Error en el servidor:", err);
  res.status(500).json({ mensaje: "Error interno del servidor" });
};

module.exports = manejadorErrores;
