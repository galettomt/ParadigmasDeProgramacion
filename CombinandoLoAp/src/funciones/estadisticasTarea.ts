import { prompt } from "../entrada/entrada";
import {
  activas,
  Estado,
  Dificultad,
  ESTADOS,
  obtenerEstado,
  obtenerDificultad,
} from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Calcula la cantidad de tareas que no fueron eliminadas
 * @param tareas Lista de tareas
 * @returns Cantidad de tareas activas
 */
export const totalTareas = (tareas: Tarea[]): number => activas(tareas).length; //cuento las tareas que NO estan eliminadas.

export const cantidadPorEstado = (tareas: Tarea[], estado: Estado): number =>
  activas(tareas).filter((t) => t.estado === estado).length;

/**
 * Calcula el porcentaje de tareas que pertenecen a un estado determinado
 * @param tareas Lista de tareas
 * @param estado Estado que se desea contabilizar
 * @returns Porcentaje de tareas correspondiente al estado
 */
export const porcentajePorEstado = (
  tareas: Tarea[],
  estado: Estado,
): number => {
  const total = totalTareas(tareas);

  return total === 0 ? 0 : (cantidadPorEstado(tareas, estado) / total) * 100;
};

export const cantidadPorDificultad = (
  tareas: Tarea[],
  dificultad: Dificultad,
): number => activas(tareas).filter((t) => t.dificultad === dificultad).length;

export const porcentajePorDificultad = (
  tareas: Tarea[],
  dificultad: Dificultad,
): number => {
  const total = totalTareas(tareas);

  return total === 0
    ? 0
    : (cantidadPorDificultad(tareas, dificultad) / total) * 100;
};

const generarTotalTareas = (tareas: Tarea[]): string =>
  `Total de tareas: ${totalTareas(tareas)}`;

const generarEstadisticasPorEstado = (tareas: Tarea[]): string =>
  (Object.keys(ESTADOS) as Estado[])
    .map(
      (estado) =>
        `${obtenerEstado(estado)}: ${cantidadPorEstado(tareas, estado)} tareas | ${porcentajePorEstado(tareas, estado).toFixed(2)}%`,
    )
    .join("\n");

const generarEstadisticasDificultad = (tareas: Tarea[]): string =>
  ([1, 2, 3] as Dificultad[])
    .map(
      (dificultad) =>
        `${obtenerDificultad(dificultad)}: ${cantidadPorDificultad(tareas, dificultad)} tareas | ${porcentajePorDificultad(tareas, dificultad).toFixed(2)}%`,
    )
    .join("\n");

/**
 * Opciones disponibles para consultar estadisticas
 */
export type OpcionEstadistica = 1 | 2 | 3;

const generarEstadistica = Object.freeze({
  1: generarTotalTareas,
  2: generarEstadisticasPorEstado,
  3: generarEstadisticasDificultad,
});

/**
 * FUNCION IMPURA
 * Muestra las estadisticas correspondientes a la opcion seleccionada
 * @param op Opcion de estadistica seleccionada
 * @param tareas Lista de tareas
 * @returns La lista de tareas
 */
export const mostrarEstadistica = (
  op: OpcionEstadistica,
  tareas: Tarea[],
): Tarea[] => {
  console.log("\n", generarEstadistica[op](tareas));

  prompt("\nPulsa cualquier tecla para volver\n> ");
  console.log("\nVolviendo...");
  return tareas;
};
