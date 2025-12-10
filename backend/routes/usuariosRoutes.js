const express = require("express");
const router = express.Router();
const usuariosController = require("../controllers/usuariosController");
const validarUsuario = require("../middlewares/validarUsuario");

router.get("/", usuariosController.listarUsuarios);
router.get("/:id", usuariosController.obtenerUsuarioPorId);
router.post("/", validarUsuario, usuariosController.crearUsuario);
router.put("/:id", validarUsuario, usuariosController.actualizarUsuario);
router.delete("/:id", usuariosController.eliminarUsuario);

module.exports = router;
