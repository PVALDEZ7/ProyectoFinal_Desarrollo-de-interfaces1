const validarPrestamo = (req, res, next) => {
  const {
    id_usuario,
    id_libro,
    fecha_prestamo,
    fecha_devolucion_prevista,
    estado_prestamo
  } = req.body;

  if (!id_usuario || !id_libro || !fecha_prestamo || !fecha_devolucion_prevista || !estado_prestamo) {
    return res.status(400).json({
      mensaje: "Faltan datos obligatorios del préstamo"
    });
  }

  next();
};

module.exports = validarPrestamo;
