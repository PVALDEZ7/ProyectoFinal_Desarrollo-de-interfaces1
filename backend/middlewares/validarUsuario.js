const validarUsuario = (req, res, next) => {
  const { nombre, apellido, correo, tipo_usuario, estado } = req.body;

  if (!nombre || !apellido || !correo || !tipo_usuario || !estado) {
    return res.status(400).json({
      mensaje: "Faltan datos obligatorios del usuario"
    });
  }

  if (!correo.includes("@")) {
    return res.status(400).json({
      mensaje: "Correo electrónico no válido"
    });
  }

  next();
};

module.exports = validarUsuario;
