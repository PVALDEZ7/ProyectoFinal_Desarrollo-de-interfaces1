const express = require("express");
const router = express.Router();
const reservasController = require("../controllers/reservasController");
const validarReserva = require("../middlewares/validarReserva");

router.get("/", reservasController.listarReservas);
router.get("/:id", reservasController.obtenerReservaPorId);
router.post("/", validarReserva, reservasController.crearReserva);
router.put("/:id", validarReserva, reservasController.actualizarReserva);
router.delete("/:id", reservasController.eliminarReserva);

module.exports = router;
