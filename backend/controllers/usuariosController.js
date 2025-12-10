const UsuarioModel = require("../models/usuarioModel");

const listarUsuarios = async (req, res, next) => {
  try {
    const usuarios = await UsuarioModel.obtenerTodos();
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};

const obtenerUsuarioPorId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const usuario = await UsuarioModel.obtenerPorId(id);

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    next(error);
  }
};

const crearUsuario = async (req, res, next) => {
  try {
    const id = await UsuarioModel.crear(req.body);
    res.status(201).json({ mensaje: "Usuario creado", id });
  } catch (error) {
    next(error);
  }
};

const actualizarUsuario = async (req, res, next) => {
  try {
    const id = req.params.id;
    await UsuarioModel.actualizar(id, req.body);
    res.json({ mensaje: "Usuario actualizado" });
  } catch (error) {
    next(error);
  }
};

const eliminarUsuario = async (req, res, next) => {
  try {
    const id = req.params.id;
    await UsuarioModel.eliminar(id);
    res.json({ mensaje: "Usuario eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
