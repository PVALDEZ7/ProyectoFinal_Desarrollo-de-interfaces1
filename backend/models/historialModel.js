const db = require("../config/db");

const HistorialModel = {
  obtenerTodos: async () => {
    const [rows] = await db.query("SELECT * FROM historial_prestamos");
    return rows;
  },

  obtenerPorId: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM historial_prestamos WHERE id_prestamo = ?",
      [id]
    );
    return rows[0];
  },

  crear: async (datos) => {
    const query = `
      INSERT INTO historial_prestamos
      (id_usuario, id_libro, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real, estado_prestamo)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.id_usuario,
      datos.id_libro,
      datos.fecha_prestamo,
      datos.fecha_devolucion_prevista,
      datos.fecha_devolucion_real || null,
      datos.estado_prestamo
    ];
    const [resultado] = await db.query(query, valores);
    return resultado.insertId;
  },

  actualizar: async (id, datos) => {
    const query = `
      UPDATE historial_prestamos
      SET id_usuario = ?, id_libro = ?, fecha_prestamo = ?, fecha_devolucion_prevista = ?, fecha_devolucion_real = ?, estado_prestamo = ?
      WHERE id_prestamo = ?
    `;
    const valores = [
      datos.id_usuario,
      datos.id_libro,
      datos.fecha_prestamo,
      datos.fecha_devolucion_prevista,
      datos.fecha_devolucion_real || null,
      datos.estado_prestamo,
      id
    ];
    await db.query(query, valores);
  },

  eliminar: async (id) => {
    await db.query("DELETE FROM historial_prestamos WHERE id_prestamo = ?", [id]);
  }
};

module.exports = HistorialModel;
