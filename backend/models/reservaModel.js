const db = require("../config/db");

const ReservaModel = {
  obtenerTodas: async () => {
    const [rows] = await db.query("SELECT * FROM reservas");
    return rows;
  },

  obtenerPorId: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM reservas WHERE id_reserva = ?",
      [id]
    );
    return rows[0];
  },

  crear: async (datos) => {
    const query = `
      INSERT INTO reservas (id_usuario, id_libro, fecha_reserva, fecha_expiracion, estado_reserva)
      VALUES (?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.id_usuario,
      datos.id_libro,
      datos.fecha_reserva,
      datos.fecha_expiracion,
      datos.estado_reserva
    ];
    const [resultado] = await db.query(query, valores);
    return resultado.insertId;
  },

  actualizar: async (id, datos) => {
    const query = `
      UPDATE reservas
      SET id_usuario = ?, id_libro = ?, fecha_reserva = ?, fecha_expiracion = ?, estado_reserva = ?
      WHERE id_reserva = ?
    `;
    const valores = [
      datos.id_usuario,
      datos.id_libro,
      datos.fecha_reserva,
      datos.fecha_expiracion,
      datos.estado_reserva,
      id
    ];
    await db.query(query, valores);
  },

  eliminar: async (id) => {
    await db.query("DELETE FROM reservas WHERE id_reserva = ?", [id]);
  }
};

module.exports = ReservaModel;
