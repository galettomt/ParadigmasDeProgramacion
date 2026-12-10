import { prompt } from "../entrada/entrada";
import {
  activas,
  ordenarPorDificultad,
  obtenerEstrellas,
  Tarea,
} from "../tipos/tipos";
import { generarLineaTarea } from "./mostrarTarea";

const generarLineaConDificultad = (tarea: Tarea): string =>
  `${generarLineaTarea(tarea)} | Dificultad: ${obtenerEstrellas(tarea.dificultad)}`;

export const generarVistaOrdenada = (tareas: Tarea[]): string =>
  tareas.map(generarLineaConDificultad).join("\n");

export const ordenarTareas = (tareas: Tarea[]): Tarea[] => {
  console.log("\nTareas ordenadas por DIFICULTAD (de facil a dificil):\n");

  console.log(generarVistaOrdenada(ordenarPorDificultad(activas(tareas))));

  prompt("Pulsa cualquier tecla para volver\n> ");
  console.log("\nVolviendo...");
  return tareas;
};
