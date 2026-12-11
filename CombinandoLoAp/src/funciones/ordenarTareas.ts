import { prompt } from "../entrada/entrada";
import {
  activas,
  ordenarPorDificultad,
  obtenerEstrellas,
  obtenerEstado,
} from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Genera una linea de texto con el identificador, titulo, estado y dificultad de una tarea.
 * @param tarea Tarea que se desea representar.
 * @returns Linea de texto con los datos de la tarea.
 */
const generarLineaConDificultad = (tarea: Tarea): string =>
  `[ ${tarea.id} ] ${tarea.titulo} | Estado: ${obtenerEstado(tarea.estado)} | Dificultad: ${obtenerEstrellas(tarea.dificultad)}`;

/**
 * Genera una vista textual de una lista de tareas
 * @param tareas Lista de tareas ordenadas
 * @returns Texto con una linea por cada tarea
 */
export const generarVistaOrdenada = (tareas: Tarea[]): string =>
  tareas.map(generarLineaConDificultad).join("\n");

/**
 * IMPURA
 * Muestra las tareas activas ordenadas por dificultad, de menor a mayor
 * @param tareas Lista completa de tareas
 * @returns La lista original de tareas sin modificaciones
 */
export const ordenarTareas = (tareas: Tarea[]): Tarea[] => {
  console.log("\nTareas ordenadas por DIFICULTAD (de facil a dificil):\n");

  console.log(generarVistaOrdenada(ordenarPorDificultad(activas(tareas))));

  prompt("Pulsa cualquier tecla para volver\n> ");
  console.log("\nVolviendo...");
  return tareas;
};
