const db = require("../config/db");

const UsuarioModel = {
  obtenerTodos: async () => {
    const [rows] = await db.query("SELECT * FROM usuarios");
    return rows;
  },

  obtenerPorId: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM usuarios WHERE id_usuario = ?",
      [id]
    );
    return rows[0];
  },

  crear: async (datos) => {
    const query = `
      INSERT INTO usuarios (nombre, apellido, correo, tipo_usuario, estado)
      VALUES (?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.nombre,
      datos.apellido,
      datos.correo,
      datos.tipo_usuario,
      datos.estado
    ];
    const [resultado] = await db.query(query, valores);
    return resultado.insertId;
  },

  actualizar: async (id, datos) => {
    const query = `
      UPDATE usuarios
      SET nombre = ?, apellido = ?, correo = ?, tipo_usuario = ?, estado = ?
      WHERE id_usuario = ?
    `;
    const valores = [
      datos.nombre,
      datos.apellido,
      datos.correo,
      datos.tipo_usuario,
      datos.estado,
      id
    ];
    await db.query(query, valores);
  },

  eliminar: async (id) => {
    await db.query("DELETE FROM usuarios WHERE id_usuario = ?", [id]);
  }
};

module.exports = UsuarioModel;
