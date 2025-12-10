const express = require("express");
const router = express.Router();
const librosController = require("../controllers/librosController");
const validarLibro = require("../middlewares/validarLibro");

router.get("/", librosController.listarLibros);
router.get("/:id", librosController.obtenerLibroPorId);
router.post("/", validarLibro, librosController.crearLibro);
router.put("/:id", validarLibro, librosController.actualizarLibro);
router.delete("/:id", librosController.eliminarLibro);

module.exports = router;
