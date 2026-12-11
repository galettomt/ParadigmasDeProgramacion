import { prompt } from "../entrada/entrada";
import { editarTarea } from "./editarTarea";
import {
  obtenerEstado,
  obtenerDificultad,
  obtenerEstrellas,
} from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

/**
 * FUNCION PURA
 * Genera una representacion textual con toda la informacion de una tarea
 * @param tarea Tarea cuyos datos se desean mostrar
 * @returns Texto con el detalle completo de la tarea
 */
export const generarVistaDetalle = (tarea: Tarea): string =>
  [
    "\nEsta es la tarea que elegiste.",
    `Titulo: ${tarea.titulo}`,
    `Descripcion: ${tarea.descripcion}`,
    `Estado: ${obtenerEstado(tarea.estado)}`,
    `Dificultad: ${obtenerEstrellas(tarea.dificultad)} (${obtenerDificultad(tarea.dificultad)})`,
    `Creacion: ${tarea.creacion}`,
    `Ultima edicion: ${tarea.ultimaEdicion ?? "No ha sido editada"}`,
    `Vencimiento: ${tarea.vencimiento ?? "No tiene fecha de vencimiento"}`,
  ].join("\n");

// ==================== FUNCIONES IMPURAS ====================
/**
 * Solicita al usuario una accion y valida su respuesta.
 * Permite editar la tarea o regresar al menu anterior.
 * @returns La opcion ingresada: "e" para editar o "0" para volver.
 */
const pedirAccion = (): string => {
  let respuesta = "";
  while (respuesta !== "0" && respuesta !== "e") {
    respuesta = prompt(
      "Si deseas editarla, presiona E, o presiona 0 para volver.\n> ",
    ).toLowerCase();

    if (respuesta !== "0" && respuesta !== "e") {
      console.log("ERROR: opcion invalida, intente nuevamente.\n");
    }

    if (respuesta === "0") {
      console.log("Volviendo...");
    }
  }
  return respuesta;
};

/**
 * Muestra el detalle de una tarea y permite acceder a su edicion
 * @param tarea Tarea cuyo detalle se desea consultar
 * @param tareas Lista de tareas disponibles
 * @returns Lista de tareas
 */
export const detalleTarea = (tarea: Tarea, tareas: Tarea[]): Tarea[] => {
  console.log(generarVistaDetalle(tarea));
  console.log("\n-------------------\n");

  const accion = pedirAccion();

  return (
    accion === "e" ? editarTarea(tarea.id, tareas) : "Volviendo...",
    tareas
  );
};
