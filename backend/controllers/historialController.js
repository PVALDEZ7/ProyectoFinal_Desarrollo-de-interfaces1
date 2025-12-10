const HistorialModel = require("../models/historialModel");

const listarPrestamos = async (req, res, next) => {
  try {
    const prestamos = await HistorialModel.obtenerTodos();
    res.json(prestamos);
  } catch (error) {
    next(error);
  }
};

const obtenerPrestamoPorId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const prestamo = await HistorialModel.obtenerPorId(id);

    if (!prestamo) {
      return res.status(404).json({ mensaje: "Préstamo no encontrado" });
    }

    res.json(prestamo);
  } catch (error) {
    next(error);
  }
};

const crearPrestamo = async (req, res, next) => {
  try {
    const id = await HistorialModel.crear(req.body);
    res.status(201).json({ mensaje: "Préstamo registrado", id });
  } catch (error) {
    next(error);
  }
};

const actualizarPrestamo = async (req, res, next) => {
  try {
    const id = req.params.id;
    await HistorialModel.actualizar(id, req.body);
    res.json({ mensaje: "Préstamo actualizado" });
  } catch (error) {
    next(error);
  }
};

const eliminarPrestamo = async (req, res, next) => {
  try {
    const id = req.params.id;
    await HistorialModel.eliminar(id);
    res.json({ mensaje: "Préstamo eliminado" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarPrestamos,
  obtenerPrestamoPorId,
  crearPrestamo,
  actualizarPrestamo,
  eliminarPrestamo
};
