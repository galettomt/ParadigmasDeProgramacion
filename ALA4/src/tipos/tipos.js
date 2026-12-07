export const ESTADOS = Object.freeze({
  p: "Pendiente", // Pendiente
  e: "En Curso", // En curso
  t: "Terminada", // Terminada
  c: "Cancelada", // Cancelada
});

export const DIFICULTADES = Object.freeze({
  1: "Facil",
  2: "Medio",
  3: "Dificil",
});

export const validarEstado = (estado) =>
  Object.values(ESTADOS).includes(estado);

export const validarDificultad = (dificultad) => [1, 2, 3].includes(dificultad);

export const construirTarea = ({
  id,
  titulo,
  descripcion,
  estado,
  dificultad,
  creacion = new Date().toISOString(),
  ultimaEdicion = null,
  vencimiento = null,
}) =>
  Object.freeze({
    id,
    titulo,
    descripcion,
    estado,
    dificultad,
    creacion,
    ultimaEdicion,
    vencimiento,
  });

export const obtenerEstado = (tarea) => tarea.estado;

export const obtenerDificultad = (tarea) => DIFICULTADES[tarea.dificultad];

export const esFechaValida = (fecha) => !isNaN(Date.parse(fecha));

export const esTituloValido = (titulo) =>
  typeof titulo === "string" && titulo.trim() !== "" && titulo.length <= 100;

export const validarTarea = (t) =>
  validarDificultad(t.dificultad) &&
  (t.descripcion === null || typeof t.descripcion === "string") &&
  esTituloValido(t.titulo) &&
  validarEstado(t.estado) &&
  esFechaValida(t.creacion) &&
  (t.ultimaEdicion === null || esFechaValida(t.ultimaEdicion)) &&
  (t.vencimiento === null || esFechaValida(t.vencimiento));
