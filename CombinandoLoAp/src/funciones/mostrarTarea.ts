import { prompt } from "../entrada/entrada";
import { detalleTarea } from "./detalleTarea";
import { obtenerEstado, activas, Estado } from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// opciones del menu
const filtroEstados = Object.freeze({
  1: { titulo: "Estas son todas tu tareas.\n", estado: "" }, //"" -> todos los estados
  2: { titulo: "Estas son tus tareas PENDIENTES.\n", estado: "p" },
  3: { titulo: "Estas son todas tus tareas EN CURSO.\n", estado: "e" },
  4: { titulo: "Estas son todas tus tareas TERMINADAS\n", estado: "t" },
  5: { titulo: "Estas son todas tus tareas CANCELADAS\n", estado: "c" },
} as const);

// ==================== FUNCIONES PURAS ====================
/**
 * Filtra las tareas segun el estado indicado
 * Si no se especifica un estado, devuelve todas las tareas recibidas
 * @param tareas Lista de tareas
 * @param estado Estado por el que se desea filtrar, vacio para todos
 * @returns Lista de tareas que cumplen con el filtro
 */
export const obtenerTareasPorEstado = (
  tareas: Tarea[],
  estado: Estado | "",
): Tarea[] =>
  estado === "" ? tareas : tareas.filter((t) => t.estado === estado);

/**
 * Genera una representacion de las tareas recibidas
 * @param tareas Lista de tareas que se desea mostra
 * @returns Texto con los datos de las tareas o un mensaje si la lista esta vacia
 */
export const generarVistaLista = (tareas: Tarea[]): string =>
  tareas.length === 0
    ? "No hay tareas para mostrar."
    : tareas
        .map(
          (t) => `[ ${t.id} ] ${t.titulo} | Estado: ${obtenerEstado(t.estado)}`,
        )
        .join("\n");

// ==================== FUNCIONES PURAS ====================
/**
 * Permite seleccionar una tarea visible para consultar sus detalles
 * @param visibles Tareas disponibles para seleccionar
 * @param tareas Lista completa de tareas
 * @returns Lista de tareas luego de la posible edicion
 */
const elegirTarea = (visibles: Tarea[], tareas: Tarea[]): Tarea[] => {
  const id = parseInt(
    prompt("Introduzca el NUMERO para verla o 0 para volver\n> "),
  );

  if (id === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  const elegida = visibles.find((t: Tarea) => t.id === id);

  if (!elegida) {
    console.log("ERROR: ID no encontrado en esta lista");
    return tareas;
  }

  return detalleTarea(elegida, tareas);
};

/**
 * Opciones disponibles para filtrar las tareas.
 */
export type OpcionFiltro = 1 | 2 | 3 | 4 | 5;

/**
 * Muestra las tareas segun el filtro seleccionado y permite consultar sus detalles
 * @param op Opcion de filtro seleccionada
 * @param tareas Lista completa de tareas
 * @returns Lista de tareas luego de la posible edición
 */
export const mostrarTarea = (op: OpcionFiltro, tareas: Tarea[]): Tarea[] => {
  const filtro = filtroEstados[op];

  const visibles = obtenerTareasPorEstado(activas(tareas), filtro.estado); //filtra las tareas activas (no eliminadas)

  console.log(filtro.titulo);
  console.log(generarVistaLista(visibles));

  if (visibles.length === 0) return tareas;

  console.log("\n¿Deseas ver los detalles de alguna?");
  return elegirTarea(visibles, tareas);
};
