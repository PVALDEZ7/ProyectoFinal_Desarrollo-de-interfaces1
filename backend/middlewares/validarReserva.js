const validarReserva = (req, res, next) => {
  const { id_usuario, id_libro, fecha_reserva, fecha_expiracion, estado_reserva } = req.body;

  if (!id_usuario || !id_libro || !fecha_reserva || !fecha_expiracion || !estado_reserva) {
    return res.status(400).json({
      mensaje: "Faltan datos obligatorios de la reserva"
    });
  }

  next();
};

module.exports = validarReserva;
