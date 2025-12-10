const LibroModel = require("../models/libroModel");

const listarLibros = async (req, res, next) => {
  try {
    const libros = await LibroModel.obtenerTodos();
    res.json(libros);
  } catch (error) {
    next(error);
  }
};

const obtenerLibroPorId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const libro = await LibroModel.obtenerPorId(id);

    if (!libro) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    res.json(libro);
  } catch (error) {
    next(error);
  }
};

const crearLibro = async (req, res, next) => {
  try {
    const id = await LibroModel.crear(req.body);
    res.status(201).json({ mensaje: "Libro creado", id });
  } catch (error) {
    next(error);
  }
};

const actualizarLibro = async (req, res, next) => {
  try {
    const id = req.params.id;
    await LibroModel.actualizar(id, req.body);
    res.json({ mensaje: "Libro actualizado" });
  } catch (error) {
    next(error);
  }
};

const eliminarLibro = async (req, res, next) => {
  try {
    const id = req.params.id;
    await LibroModel.eliminar(id);
    res.json({ mensaje: "Libro eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarLibros,
  obtenerLibroPorId,
  crearLibro,
  actualizarLibro,
  eliminarLibro
};
