import { Tarea } from "./Tarea";

/**
 * Contiene los estados posibles de una tarea
 */
export const ESTADOS = Object.freeze({
  p: "Pendiente", // Pendiente
  e: "En Curso", // En curso
  t: "Terminada", // Terminada
  c: "Cancelada", // Cancelada
});

/**
 * Contiene los niveles de dificultad disponibles
 */
export const DIFICULTADES = Object.freeze({
  1: "Facil",
  2: "Media",
  3: "Dificil",
});

/**
 * Representación visual de cada nivel de dificultad con estrellas
 */
export const DIFICULTADES_ESTRELLAS = Object.freeze({
  1: "★ ☆ ☆",
  2: "★ ★ ☆",
  3: "★ ★ ★",
});

/**
 * Representa los estados posibles de una tarea
 */
export type Estado = keyof typeof ESTADOS;

/**
 * Representa los niveles de dificultad posibles (1, 2 o 3)
 */
export type Dificultad = keyof typeof DIFICULTADES;

// ==================== FUNCIONES PURAS ====================
/**
 * Devuelve la representación visual de una dificultad mediante estrellas.
 * @param dificultad Nivel de dificultad de la tarea.
 * @returns Representación en estrellas.
 */
export const obtenerEstrellas = (dificultad: Dificultad): string =>
  DIFICULTADES_ESTRELLAS[dificultad];

/**
 * Comprueba si un estado pertenece a los estados disponibles
 * @param estado
 * @returns true si el estado es valido; false en caso contrario
 */
export const validarEstado = (estado: string): boolean =>
  Object.keys(ESTADOS).includes(estado);

/**
 * Comprueba si una dificultad pertenece a las dificultades disponibles
 * @param dificultad Valor numerico a validar
 * @return true si la dificultad es valida; false en caso contrario
 */
export const validarDificultad = (dificultad: number): boolean =>
  [1, 2, 3].includes(dificultad);

/**
 * Devuelve el nombre correspondiente a un estado
 * @param estado codigo del estado
 * @return devuelve el estado
 */
export const obtenerEstado = (estado: Estado): string => ESTADOS[estado];
/**
 * Obtiene el nombre correspondiente a una dificultad
 * @param dificultad
 * @return devuelve la dificultad
 */
export const obtenerDificultad = (dificultad: Dificultad): string =>
  DIFICULTADES[dificultad];

/**
 * Comprueba si una fecha es valida
 * @param fecha Fecha que se desea comprobar
 * @returns true si puede interpretarse; false en caso contrario.
 */
export const esFechaValida = (fecha: string) => !isNaN(Date.parse(fecha));

/**
 * Comprueba que un titulo no esta vacío y no supere los 100 caracteres
 * @param titulo Texto que se desea validar.
 * @returns true si el título no está vacío y tiene como máximo 100 caracteres.
 */
export const esTituloValido = (titulo: string) =>
  titulo.trim() !== "" && titulo.trim().length <= 100;

/**
 * Comprueba si los datos de una tarea son validos
 * @param tarea Tarea que se desea validar
 * @return true si cumple con todas las validaciones(es valida); false en caso contrario
 */
export const validarTarea = (tarea: Tarea): boolean =>
  validarDificultad(tarea.dificultad) &&
  esTituloValido(tarea.titulo) &&
  validarEstado(tarea.estado) &&
  esFechaValida(tarea.creacion) &&
  (tarea.vencimiento === null || esFechaValida(tarea.vencimiento));

/**
 * Devuelve las tareas que no fueron eliminadas.
 * @param tareas Lista de tareas que se desea filtrar.
 * @returns Nueva lista con las tareas activas.
 */
export const activas = (tareas: Tarea[]): Tarea[] =>
  tareas.filter((t) => t.estaActiva());

/**
 * Ordena las tareas de menor a mayor dificultad sin modificar el array original
 * @param tareas Lista de tareas a ordenar
 * @return Nueva lista ordenada por dificultad
 */
export const ordenarPorDificultad = (tareas: Tarea[]): Tarea[] =>
  [...tareas].sort((a, b) => a.dificultad - b.dificultad);
