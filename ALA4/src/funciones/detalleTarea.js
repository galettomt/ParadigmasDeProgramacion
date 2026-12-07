import { prompt } from "../entrada/entrada.js";
import { editarTarea } from "./editarTarea.js";
import { obtenerEstado, obtenerDificultad } from "../tipos/tipos.js";

export const formatearDetalle = (tarea) =>
  [
    "\nEsta es la tarea que elegiste.",
    `Titulo: ${tarea.titulo}`,
    `Descripcion: ${tarea.descripcion}`,
    `Estado: ${obtenerEstado(tarea)}`,
    `Dificultad: ${obtenerDificultad(tarea)}`,
    `Creacion: ${tarea.creacion}`,
    `Ultima edicion: ${tarea.ultimaEdicion ?? "No ha sido editada"}`,
    `Vencimiento: ${tarea.vencimiento ?? "No tiene fecha de vencimiento"}`,
  ].join("\n");

const esAccionValida = (texto) => ["e", "0"].includes(texto);

const pedirAccion = () => {
  const respuesta = prompt(
    "Si deseas editarla, presiona E, o presiona 0 para volver.\n> ",
  ).toLowerCase();
  if (esAccionValida(respuesta)) return respuesta;
  console.log("ERROR: opcion invalida, intente nuevamente.\n");
  return pedirAccion();
};

export const detalleTarea = (tarea, tareas) => {
  console.log(formatearDetalle(tarea));
  console.log("\n-------------------\n");

  if (pedirAccion() === "e") {
    tareas = editarTarea(tarea.id, tareas);
  }

  console.log("Volviendo...");

  return tareas;
};
