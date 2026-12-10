import { prompt } from "../entrada/entrada";
import { editarTarea } from "./editarTarea";
import {
  obtenerEstado,
  obtenerDificultad,
  obtenerEstrellas,
} from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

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

const pedirAccion = (): string => {
  const respuesta = prompt(
    "Si deseas editarla, presiona E, o presiona 0 para volver.\n> ",
  ).toLowerCase();

  if (["e", "0"].includes(respuesta)) return respuesta;

  console.log("ERROR: opcion invalida, intente nuevamente.\n");

  return pedirAccion();
};

export const detalleTarea = (tarea: Tarea, tareas: Tarea[]): Tarea[] => {
  console.log(generarVistaDetalle(tarea));
  console.log("\n-------------------\n");

  const accion = pedirAccion();

  console.log("Volviendo...");

  return accion === "e" ? editarTarea(tarea.id, tareas) : tareas;
};
