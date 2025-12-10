const db = require("../config/db");

const LibroModel = {
  obtenerTodos: async () => {
    const [rows] = await db.query("SELECT * FROM libros");
    return rows;
  },

  obtenerPorId: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM libros WHERE id_libro = ?",
      [id]
    );
    return rows[0];
  },

  crear: async (datos) => {
    const query = `
      INSERT INTO libros (titulo, autor, categoria, anio_publicacion, stock_total, stock_disponible)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const valores = [
      datos.titulo,
      datos.autor,
      datos.categoria,
      datos.anio_publicacion,
      datos.stock_total,
      datos.stock_disponible ?? datos.stock_total
    ];
    const [resultado] = await db.query(query, valores);
    return resultado.insertId;
  },

  actualizar: async (id, datos) => {
    const query = `
      UPDATE libros
      SET titulo = ?, autor = ?, categoria = ?, anio_publicacion = ?, stock_total = ?, stock_disponible = ?
      WHERE id_libro = ?
    `;
    const valores = [
      datos.titulo,
      datos.autor,
      datos.categoria,
      datos.anio_publicacion,
      datos.stock_total,
      datos.stock_disponible,
      id
    ];
    await db.query(query, valores);
  },

  eliminar: async (id) => {
    await db.query("DELETE FROM libros WHERE id_libro = ?", [id]);
  }
};

module.exports = LibroModel;
