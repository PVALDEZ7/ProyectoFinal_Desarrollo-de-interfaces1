const validarLibro = (req, res, next) => {
  const { titulo, autor, categoria, anio_publicacion, stock_total } = req.body;

  if (!titulo || !autor || !categoria || !anio_publicacion || stock_total == null) {
    return res.status(400).json({
      mensaje: "Faltan datos obligatorios del libro"
    });
  }

  if (stock_total < 0) {
    return res.status(400).json({
      mensaje: "El stock total no puede ser negativo"
    });
  }

  next();
};

module.exports = validarLibro;
