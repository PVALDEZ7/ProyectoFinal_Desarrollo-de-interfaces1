// URLs de la API
const API_LIBROS = "http://localhost:3000/api/libros";
const API_USUARIOS = "http://localhost:3000/api/usuarios";
const API_RESERVAS = "http://localhost:3000/api/reservas";
const API_HISTORIAL = "http://localhost:3000/api/historial";

/* ==================== LIBROS ==================== */
const formLibro = document.getElementById("formLibro");
const tablaLibros = document.getElementById("tablaLibros");
const mensajeLibros = document.getElementById("mensajeLibros");
let librosData = [];
let idLibroEditando = null;

/* ==================== USUARIOS ==================== */
const formUsuario = document.getElementById("formUsuario");
const tablaUsuarios = document.getElementById("tablaUsuarios");
const mensajeUsuarios = document.getElementById("mensajeUsuarios");
let usuariosData = [];
let idUsuarioEditando = null;

/* ==================== RESERVAS ==================== */
const formReserva = document.getElementById("formReserva");
const tablaReservas = document.getElementById("tablaReservas");
const mensajeReservas = document.getElementById("mensajeReservas");
const selectUsuarioReserva = document.getElementById("usuarioReserva");
const selectLibroReserva = document.getElementById("libroReserva");
let reservasData = [];
let idReservaEditando = null;

/* ==================== HISTORIAL ==================== */
const formPrestamo = document.getElementById("formPrestamo");
const tablaPrestamos = document.getElementById("tablaPrestamos");
const mensajePrestamos = document.getElementById("mensajePrestamos");
const selectUsuarioPrestamo = document.getElementById("usuarioPrestamo");
const selectLibroPrestamo = document.getElementById("libroPrestamo");
let prestamosData = [];
let idPrestamoEditando = null;

/* ==================== INICIO ==================== */

document.addEventListener("DOMContentLoaded", () => {
  cargarLibros();
  cargarUsuarios();
  cargarReservas();
  cargarPrestamos();
});

/* ==================== FUNCIONES COMPARTIDAS ==================== */

// Rellena los selects de usuarios y libros para reservas y préstamos
const actualizarSelects = () => {
  // Usuarios
  const selectsUsuarios = [selectUsuarioReserva, selectUsuarioPrestamo];
  selectsUsuarios.forEach((sel) => {
    if (!sel) return;
    sel.innerHTML = '<option value="">Seleccione</option>';
    usuariosData.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u.id_usuario;
      opt.textContent = `${u.id_usuario} - ${u.nombre} ${u.apellido}`;
      sel.appendChild(opt);
    });
  });

  // Libros
  const selectsLibros = [selectLibroReserva, selectLibroPrestamo];
  selectsLibros.forEach((sel) => {
    if (!sel) return;
    sel.innerHTML = '<option value="">Seleccione</option>';
    librosData.forEach((l) => {
      const opt = document.createElement("option");
      opt.value = l.id_libro;
      opt.textContent = `${l.id_libro} - ${l.titulo}`;
      sel.appendChild(opt);
    });
  });
};

const nombreUsuarioPorId = (id) => {
  const u = usuariosData.find((x) => x.id_usuario === id);
  return u ? `${u.nombre} ${u.apellido}` : `ID ${id}`;
};

const tituloLibroPorId = (id) => {
  const l = librosData.find((x) => x.id_libro === id);
  return l ? l.titulo : `ID ${id}`;
};

/* ==================== LIBROS ==================== */

const cargarLibros = async () => {
  try {
    const resp = await fetch(API_LIBROS);
    librosData = await resp.json();
    pintarTablaLibros();
    actualizarSelects();
  } catch (error) {
    console.error("Error al cargar libros", error);
  }
};

const pintarTablaLibros = () => {
  tablaLibros.innerHTML = "";
  librosData.forEach((libro) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${libro.id_libro}</td>
      <td>${libro.titulo}</td>
      <td>${libro.autor}</td>
      <td>${libro.categoria}</td>
      <td>${libro.anio_publicacion}</td>
      <td>${libro.stock_disponible}</td>
      <td>
        <button class="btn-editar" data-id="${libro.id_libro}" data-tipo="libro">Editar</button>
        <button class="btn-eliminar" data-id="${libro.id_libro}" data-tipo="libro">Eliminar</button>
      </td>
    `;
    tablaLibros.appendChild(fila);
  });

  document.querySelectorAll(".btn-editar[data-tipo='libro']").forEach((btn) =>
    btn.addEventListener("click", manejarEditarLibro)
  );
  document.querySelectorAll(".btn-eliminar[data-tipo='libro']").forEach((btn) =>
    btn.addEventListener("click", manejarEliminarLibro)
  );
};

formLibro.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoLibro = {
    titulo: document.getElementById("titulo").value,
    autor: document.getElementById("autor").value,
    categoria: document.getElementById("categoria").value,
    anio_publicacion: parseInt(document.getElementById("anio").value),
    stock_total: parseInt(document.getElementById("stock").value),
    stock_disponible: parseInt(document.getElementById("stock").value)
  };

  try {
    let url = API_LIBROS;
    let metodo = "POST";

    if (idLibroEditando !== null) {
      url = `${API_LIBROS}/${idLibroEditando}`;
      metodo = "PUT";
    }

    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoLibro)
    });

    const data = await resp.json();

    if (!resp.ok) {
      mensajeLibros.style.color = "red";
      mensajeLibros.textContent = data.mensaje || "Error al guardar libro";
      return;
    }

    mensajeLibros.style.color = "green";
    mensajeLibros.textContent =
      idLibroEditando === null ? "Libro registrado con éxito" : "Libro actualizado con éxito";

    formLibro.reset();
    idLibroEditando = null;
    formLibro.querySelector("button[type='submit']").textContent = "Guardar libro";
    cargarLibros();
  } catch (error) {
    console.error("Error al guardar libro", error);
    mensajeLibros.style.color = "red";
    mensajeLibros.textContent = "Error de conexión con el servidor";
  }
});

const manejarEditarLibro = (e) => {
  const id = parseInt(e.target.dataset.id);
  const libro = librosData.find((l) => l.id_libro === id);
  if (!libro) return;

  document.getElementById("titulo").value = libro.titulo;
  document.getElementById("autor").value = libro.autor;
  document.getElementById("categoria").value = libro.categoria;
  document.getElementById("anio").value = libro.anio_publicacion;
  document.getElementById("stock").value = libro.stock_total;

  idLibroEditando = id;
  formLibro.querySelector("button[type='submit']").textContent = "Actualizar libro";
  mensajeLibros.textContent = "";
};

const manejarEliminarLibro = async (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!window.confirm("¿Seguro que deseas eliminar este libro?")) return;

  try {
    const resp = await fetch(`${API_LIBROS}/${id}`, { method: "DELETE" });
    const data = await resp.json();

    if (!resp.ok) {
      mensajeLibros.style.color = "red";
      mensajeLibros.textContent = data.mensaje || "Error al eliminar libro";
      return;
    }

    mensajeLibros.style.color = "green";
    mensajeLibros.textContent = "Libro eliminado con éxito";
    cargarLibros();
  } catch (error) {
    console.error("Error al eliminar libro", error);
    mensajeLibros.style.color = "red";
    mensajeLibros.textContent = "Error de conexión con el servidor";
  }
};

/* ==================== USUARIOS ==================== */

const cargarUsuarios = async () => {
  try {
    const resp = await fetch(API_USUARIOS);
    usuariosData = await resp.json();
    pintarTablaUsuarios();
    actualizarSelects();
  } catch (error) {
    console.error("Error al cargar usuarios", error);
  }
};

const pintarTablaUsuarios = () => {
  tablaUsuarios.innerHTML = "";
  usuariosData.forEach((usuario) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${usuario.id_usuario}</td>
      <td>${usuario.nombre}</td>
      <td>${usuario.apellido}</td>
      <td>${usuario.correo}</td>
      <td>${usuario.tipo_usuario}</td>
      <td>${usuario.estado}</td>
      <td>
        <button class="btn-editar" data-id="${usuario.id_usuario}" data-tipo="usuario">Editar</button>
        <button class="btn-eliminar" data-id="${usuario.id_usuario}" data-tipo="usuario">Eliminar</button>
      </td>
    `;
    tablaUsuarios.appendChild(fila);
  });

  document.querySelectorAll(".btn-editar[data-tipo='usuario']").forEach((btn) =>
    btn.addEventListener("click", manejarEditarUsuario)
  );
  document.querySelectorAll(".btn-eliminar[data-tipo='usuario']").forEach((btn) =>
    btn.addEventListener("click", manejarEliminarUsuario)
  );
};

formUsuario.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoUsuario = {
    nombre: document.getElementById("nombreUsuario").value,
    apellido: document.getElementById("apellidoUsuario").value,
    correo: document.getElementById("correoUsuario").value,
    tipo_usuario: document.getElementById("tipoUsuario").value,
    estado: document.getElementById("estadoUsuario").value
  };

  try {
    let url = API_USUARIOS;
    let metodo = "POST";

    if (idUsuarioEditando !== null) {
      url = `${API_USUARIOS}/${idUsuarioEditando}`;
      metodo = "PUT";
    }

    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoUsuario)
    });

    const data = await resp.json();

    if (!resp.ok) {
      mensajeUsuarios.style.color = "red";
      mensajeUsuarios.textContent = data.mensaje || "Error al guardar usuario";
      return;
    }

    mensajeUsuarios.style.color = "green";
    mensajeUsuarios.textContent =
      idUsuarioEditando === null ? "Usuario registrado con éxito" : "Usuario actualizado con éxito";

    formUsuario.reset();
    idUsuarioEditando = null;
    formUsuario.querySelector("button[type='submit']").textContent = "Guardar usuario";
    cargarUsuarios();
  } catch (error) {
    console.error("Error al guardar usuario", error);
    mensajeUsuarios.style.color = "red";
    mensajeUsuarios.textContent = "Error de conexión con el servidor";
  }
});

const manejarEditarUsuario = (e) => {
  const id = parseInt(e.target.dataset.id);
  const usuario = usuariosData.find((u) => u.id_usuario === id);
  if (!usuario) return;

  document.getElementById("nombreUsuario").value = usuario.nombre;
  document.getElementById("apellidoUsuario").value = usuario.apellido;
  document.getElementById("correoUsuario").value = usuario.correo;
  document.getElementById("tipoUsuario").value = usuario.tipo_usuario;
  document.getElementById("estadoUsuario").value = usuario.estado;

  idUsuarioEditando = id;
  formUsuario.querySelector("button[type='submit']").textContent = "Actualizar usuario";
  mensajeUsuarios.textContent = "";
};

const manejarEliminarUsuario = async (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

  try {
    const resp = await fetch(`${API_USUARIOS}/${id}`, { method: "DELETE" });
    const data = await resp.json();

    if (!resp.ok) {
      mensajeUsuarios.style.color = "red";
      mensajeUsuarios.textContent = data.mensaje || "Error al eliminar usuario";
      return;
    }

    mensajeUsuarios.style.color = "green";
    mensajeUsuarios.textContent = "Usuario eliminado con éxito";
    cargarUsuarios();
  } catch (error) {
    console.error("Error al eliminar usuario", error);
    mensajeUsuarios.style.color = "red";
    mensajeUsuarios.textContent = "Error de conexión con el servidor";
  }
};

/* ==================== RESERVAS ==================== */

const cargarReservas = async () => {
  try {
    const resp = await fetch(API_RESERVAS);
    reservasData = await resp.json();
    pintarTablaReservas();
  } catch (error) {
    console.error("Error al cargar reservas", error);
  }
};

const pintarTablaReservas = () => {
  tablaReservas.innerHTML = "";
  reservasData.forEach((reserva) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${reserva.id_reserva}</td>
      <td>${nombreUsuarioPorId(reserva.id_usuario)}</td>
      <td>${tituloLibroPorId(reserva.id_libro)}</td>
      <td>${reserva.fecha_reserva?.substring(0, 10) || ""}</td>
      <td>${reserva.fecha_expiracion?.substring(0, 10) || ""}</td>
      <td>${reserva.estado_reserva}</td>
      <td>
        <button class="btn-editar" data-id="${reserva.id_reserva}" data-tipo="reserva">Editar</button>
        <button class="btn-eliminar" data-id="${reserva.id_reserva}" data-tipo="reserva">Eliminar</button>
      </td>
    `;
    tablaReservas.appendChild(fila);
  });

  document.querySelectorAll(".btn-editar[data-tipo='reserva']").forEach((btn) =>
    btn.addEventListener("click", manejarEditarReserva)
  );
  document.querySelectorAll(".btn-eliminar[data-tipo='reserva']").forEach((btn) =>
    btn.addEventListener("click", manejarEliminarReserva)
  );
};

formReserva.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevaReserva = {
    id_usuario: parseInt(selectUsuarioReserva.value),
    id_libro: parseInt(selectLibroReserva.value),
    fecha_reserva: document.getElementById("fechaReserva").value,
    fecha_expiracion: document.getElementById("fechaExpiracion").value,
    estado_reserva: document.getElementById("estadoReserva").value
  };

  try {
    let url = API_RESERVAS;
    let metodo = "POST";

    if (idReservaEditando !== null) {
      url = `${API_RESERVAS}/${idReservaEditando}`;
      metodo = "PUT";
    }

    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevaReserva)
    });

    const data = await resp.json();

    if (!resp.ok) {
      mensajeReservas.style.color = "red";
      mensajeReservas.textContent = data.mensaje || "Error al guardar reserva";
      return;
    }

    mensajeReservas.style.color = "green";
    mensajeReservas.textContent =
      idReservaEditando === null ? "Reserva registrada con éxito" : "Reserva actualizada con éxito";

    formReserva.reset();
    idReservaEditando = null;
    formReserva.querySelector("button[type='submit']").textContent = "Guardar reserva";
    actualizarSelects();
    cargarReservas();
  } catch (error) {
    console.error("Error al guardar reserva", error);
    mensajeReservas.style.color = "red";
    mensajeReservas.textContent = "Error de conexión con el servidor";
  }
});

const manejarEditarReserva = (e) => {
  const id = parseInt(e.target.dataset.id);
  const reserva = reservasData.find((r) => r.id_reserva === id);
  if (!reserva) return;

  selectUsuarioReserva.value = reserva.id_usuario;
  selectLibroReserva.value = reserva.id_libro;
  document.getElementById("fechaReserva").value = reserva.fecha_reserva.substring(0, 10);
  document.getElementById("fechaExpiracion").value = reserva.fecha_expiracion.substring(0, 10);
  document.getElementById("estadoReserva").value = reserva.estado_reserva;

  idReservaEditando = id;
  formReserva.querySelector("button[type='submit']").textContent = "Actualizar reserva";
  mensajeReservas.textContent = "";
};

const manejarEliminarReserva = async (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!window.confirm("¿Seguro que deseas eliminar esta reserva?")) return;

  try {
    const resp = await fetch(`${API_RESERVAS}/${id}`, { method: "DELETE" });
    const data = await resp.json();

    if (!resp.ok) {
      mensajeReservas.style.color = "red";
      mensajeReservas.textContent = data.mensaje || "Error al eliminar reserva";
      return;
    }

    mensajeReservas.style.color = "green";
    mensajeReservas.textContent = "Reserva eliminada con éxito";
    cargarReservas();
  } catch (error) {
    console.error("Error al eliminar reserva", error);
    mensajeReservas.style.color = "red";
    mensajeReservas.textContent = "Error de conexión con el servidor";
  }
};

/* ==================== HISTORIAL DE PRÉSTAMOS ==================== */

const cargarPrestamos = async () => {
  try {
    const resp = await fetch(API_HISTORIAL);
    prestamosData = await resp.json();
    pintarTablaPrestamos();
  } catch (error) {
    console.error("Error al cargar préstamos", error);
  }
};

const pintarTablaPrestamos = () => {
  tablaPrestamos.innerHTML = "";
  prestamosData.forEach((p) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${p.id_prestamo}</td>
      <td>${nombreUsuarioPorId(p.id_usuario)}</td>
      <td>${tituloLibroPorId(p.id_libro)}</td>
      <td>${p.fecha_prestamo?.substring(0, 10) || ""}</td>
      <td>${p.fecha_devolucion_prevista?.substring(0, 10) || ""}</td>
      <td>${p.fecha_devolucion_real ? p.fecha_devolucion_real.substring(0, 10) : ""}</td>
      <td>${p.estado_prestamo}</td>
      <td>
        <button class="btn-editar" data-id="${p.id_prestamo}" data-tipo="prestamo">Editar</button>
        <button class="btn-eliminar" data-id="${p.id_prestamo}" data-tipo="prestamo">Eliminar</button>
      </td>
    `;
    tablaPrestamos.appendChild(fila);
  });

  document.querySelectorAll(".btn-editar[data-tipo='prestamo']").forEach((btn) =>
    btn.addEventListener("click", manejarEditarPrestamo)
  );
  document.querySelectorAll(".btn-eliminar[data-tipo='prestamo']").forEach((btn) =>
    btn.addEventListener("click", manejarEliminarPrestamo)
  );
};

formPrestamo.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoPrestamo = {
    id_usuario: parseInt(selectUsuarioPrestamo.value),
    id_libro: parseInt(selectLibroPrestamo.value),
    fecha_prestamo: document.getElementById("fechaPrestamo").value,
    fecha_devolucion_prevista: document.getElementById("fechaDevPrevista").value,
    fecha_devolucion_real: document.getElementById("fechaDevReal").value || null,
    estado_prestamo: document.getElementById("estadoPrestamo").value
  };

  try {
    let url = API_HISTORIAL;
    let metodo = "POST";

    if (idPrestamoEditando !== null) {
      url = `${API_HISTORIAL}/${idPrestamoEditando}`;
      metodo = "PUT";
    }

    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoPrestamo)
    });

    const data = await resp.json();

    if (!resp.ok) {
      mensajePrestamos.style.color = "red";
      mensajePrestamos.textContent = data.mensaje || "Error al guardar préstamo";
      return;
    }

    mensajePrestamos.style.color = "green";
    mensajePrestamos.textContent =
      idPrestamoEditando === null ? "Préstamo registrado con éxito" : "Préstamo actualizado con éxito";

    formPrestamo.reset();
    idPrestamoEditando = null;
    formPrestamo.querySelector("button[type='submit']").textContent = "Guardar préstamo";
    actualizarSelects();
    cargarPrestamos();
  } catch (error) {
    console.error("Error al guardar préstamo", error);
    mensajePrestamos.style.color = "red";
    mensajePrestamos.textContent = "Error de conexión con el servidor";
  }
});

const manejarEditarPrestamo = (e) => {
  const id = parseInt(e.target.dataset.id);
  const p = prestamosData.find((x) => x.id_prestamo === id);
  if (!p) return;

  selectUsuarioPrestamo.value = p.id_usuario;
  selectLibroPrestamo.value = p.id_libro;
  document.getElementById("fechaPrestamo").value = p.fecha_prestamo.substring(0, 10);
  document.getElementById("fechaDevPrevista").value = p.fecha_devolucion_prevista.substring(0, 10);
  document.getElementById("fechaDevReal").value = p.fecha_devolucion_real
    ? p.fecha_devolucion_real.substring(0, 10)
    : "";
  document.getElementById("estadoPrestamo").value = p.estado_prestamo;

  idPrestamoEditando = id;
  formPrestamo.querySelector("button[type='submit']").textContent = "Actualizar préstamo";
  mensajePrestamos.textContent = "";
};

const manejarEliminarPrestamo = async (e) => {
  const id = parseInt(e.target.dataset.id);
  if (!window.confirm("¿Seguro que deseas eliminar este préstamo?")) return;

  try {
    const resp = await fetch(`${API_HISTORIAL}/${id}`, { method: "DELETE" });
    const data = await resp.json();

    if (!resp.ok) {
      mensajePrestamos.style.color = "red";
      mensajePrestamos.textContent = data.mensaje || "Error al eliminar préstamo";
      return;
    }

    mensajePrestamos.style.color = "green";
    mensajePrestamos.textContent = "Préstamo eliminado con éxito";
    cargarPrestamos();
  } catch (error) {
    console.error("Error al eliminar préstamo", error);
    mensajePrestamos.style.color = "red";
    mensajePrestamos.textContent = "Error de conexión con el servidor";
  }
};
