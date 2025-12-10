const express = require("express");
const router = express.Router();
const historialController = require("../controllers/historialController");
const validarPrestamo = require("../middlewares/validarPrestamo");

router.get("/", historialController.listarPrestamos);
router.get("/:id", historialController.obtenerPrestamoPorId);
router.post("/", validarPrestamo, historialController.crearPrestamo);
router.put("/:id", validarPrestamo, historialController.actualizarPrestamo);
router.delete("/:id", historialController.eliminarPrestamo);

module.exports = router;
