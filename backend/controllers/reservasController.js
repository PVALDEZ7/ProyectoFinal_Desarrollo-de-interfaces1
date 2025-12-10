const ReservaModel = require("../models/reservaModel");

const listarReservas = async (req, res, next) => {
  try {
    const reservas = await ReservaModel.obtenerTodas();
    res.json(reservas);
  } catch (error) {
    next(error);
  }
};

const obtenerReservaPorId = async (req, res, next) => {
  try {
    const id = req.params.id;
    const reserva = await ReservaModel.obtenerPorId(id);

    if (!reserva) {
      return res.status(404).json({ mensaje: "Reserva no encontrada" });
    }

    res.json(reserva);
  } catch (error) {
    next(error);
  }
};

const crearReserva = async (req, res, next) => {
  try {
    const id = await ReservaModel.crear(req.body);
    res.status(201).json({ mensaje: "Reserva creada", id });
  } catch (error) {
    next(error);
  }
};

const actualizarReserva = async (req, res, next) => {
  try {
    const id = req.params.id;
    await ReservaModel.actualizar(id, req.body);
    res.json({ mensaje: "Reserva actualizada" });
  } catch (error) {
    next(error);
  }
};

const eliminarReserva = async (req, res, next) => {
  try {
    const id = req.params.id;
    await ReservaModel.eliminar(id);
    res.json({ mensaje: "Reserva eliminada" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarReservas,
  obtenerReservaPorId,
  crearReserva,
  actualizarReserva,
  eliminarReserva
};
