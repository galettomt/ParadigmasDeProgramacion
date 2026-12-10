import { prompt } from "../entrada/entrada";
import {
  activas,
  ordenarPorDificultad,
  obtenerEstrellas,
  obtenerEstado,
} from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

const generarLineaConDificultad = (tarea: Tarea): string =>
  `[ ${tarea.id} ] ${tarea.titulo} | Estado: ${obtenerEstado(tarea.estado)} | Dificultad: ${obtenerEstrellas(tarea.dificultad)}]`;

export const generarVistaOrdenada = (tareas: Tarea[]): string =>
  tareas.map(generarLineaConDificultad).join("\n");

export const ordenarTareas = (tareas: Tarea[]): Tarea[] => {
  console.log("\nTareas ordenadas por DIFICULTAD (de facil a dificil):\n");

  console.log(generarVistaOrdenada(ordenarPorDificultad(activas(tareas))));

  prompt("Pulsa cualquier tecla para volver\n> ");
  console.log("\nVolviendo...");
  return tareas;
};
