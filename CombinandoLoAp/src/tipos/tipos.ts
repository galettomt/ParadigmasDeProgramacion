export const ESTADOS = Object.freeze({
  p: "Pendiente", // Pendiente
  e: "En Curso", // En curso
  t: "Terminada", // Terminada
  c: "Cancelada", // Cancelada
});

export const DIFICULTADES = Object.freeze({
  1: "Facil",
  2: "Media",
  3: "Dificil",
});

const DIFICULTADES_ESTRELLAS = Object.freeze({
  1: "★ ☆ ☆",
  2: "★ ★ ☆",
  3: "★ ★ ★",
});

export type Estado = keyof typeof ESTADOS;

export type Dificultad = keyof typeof DIFICULTADES;

export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string | null;
  estado: Estado;
  dificultad: Dificultad;
  creacion: string;
  ultimaEdicion: string | null;
  vencimiento: string | null;
  eliminada: boolean;
}

export const obtenerEstrellas = (dificultad: Dificultad): string =>
  DIFICULTADES_ESTRELLAS[dificultad];

export const validarEstado = (estado: string): boolean =>
  Object.keys(ESTADOS).includes(estado);

export const validarDificultad = (dificultad: number): boolean =>
  [1, 2, 3].includes(dificultad);

export const construirTarea = (
  id: number,
  titulo: string,
  descripcion: string,
  estado: Estado,
  dificultad: Dificultad,
): Tarea =>
  Object.freeze({
    id,
    titulo,
    descripcion,
    estado,
    dificultad,
    creacion: new Date().toISOString(),
    ultimaEdicion: null,
    vencimiento: null,
    eliminada: false,
  });

export const obtenerEstado = (estado: Estado): string => ESTADOS[estado];

export const obtenerDificultad = (dificultad: Dificultad): string =>
  DIFICULTADES[dificultad];

export const esFechaValida = (fecha: string) => !isNaN(Date.parse(fecha));

export const esTituloValido = (titulo: string) =>
  typeof titulo === "string" && titulo.trim() !== "" && titulo.length <= 100;

export const validarTarea = (tarea: Tarea): boolean =>
  validarDificultad(tarea.dificultad) &&
  esTituloValido(tarea.titulo) &&
  validarEstado(tarea.estado) &&
  esFechaValida(tarea.creacion);

//eliminar tareas
export const marcarEliminada = (tarea: Tarea, fecha: string): Tarea => ({
  ...tarea,
  eliminada: true,
  ultimaEdicion: fecha,
});

export const activas = (tareas: Tarea[]): Tarea[] =>
  tareas.filter((t) => !t.eliminada);

//ordenar tareas
export const ordenarPorDificultad = (tareas: Tarea[]): Tarea[] =>
  [...tareas].sort((a, b) => a.dificultad - b.dificultad);
