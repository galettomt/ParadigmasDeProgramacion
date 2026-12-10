import { prompt } from "../entrada/entrada";
import { editarTarea } from "./editarTarea";
import {
  obtenerEstado,
  obtenerDificultad,
  obtenerEstrellas,
  Tarea,
} from "../tipos/tipos";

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

const esAccionValida = (texto: string): boolean => ["e", "0"].includes(texto);

const pedirAccion = (): string => {
  const respuesta = prompt(
    "Si deseas editarla, presiona E, o presiona 0 para volver.\n> ",
  ).toLowerCase();
  if (esAccionValida(respuesta)) return respuesta;
  console.log("ERROR: opcion invalida, intente nuevamente.\n");
  return pedirAccion();
};

export const detalleTarea = (tarea: Tarea, tareas: Tarea[]): Tarea[] => {
  console.log(generarVistaDetalle(tarea));
  console.log("\n-------------------\n");

  const accion = pedirAccion();

  const resultado = accion === "e" ? editarTarea(tarea.id, tareas) : tareas;

  console.log("Volviendo...");

  return resultado;
};
