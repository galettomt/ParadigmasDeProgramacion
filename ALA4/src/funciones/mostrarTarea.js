import { prompt } from "../entrada/entrada.js";
import { detalleTarea } from "./detalleTarea.js";
import { ESTADOS, obtenerEstado } from "../tipos/tipos.js";

// opción del menú -> título y estado ("" = todos)
const FILTROS = Object.freeze({
  1: { titulo: "Estas son todas tu tareas.\n", estado: "" },
  2: { titulo: "Estas son tus tareas PENDIENTES.\n", estado: ESTADOS.p },
  3: { titulo: "Estas son todas tus tareas EN CURSO.\n", estado: ESTADOS.e },
  4: { titulo: "Estas son todas tus tareas TERMINADAS\n", estado: ESTADOS.t },
  5: { titulo: "Estas son todas tus tareas CANCELADAS\n", estado: ESTADOS.c },
});

export const filtrarPorEstado = (tareas, estado) =>
  estado === "" ? tareas : tareas.filter((t) => t.estado === estado);

export const formatearItem = (tarea) =>
  `[ ${tarea.id} ] ${tarea.titulo} | Estado: ${obtenerEstado(tarea)}`;

export const formatearLista = (tareas) =>
  tareas.length === 0
    ? "No hay tareas para mostrar."
    : tareas.map(formatearItem).join("\n");

const seleccionarTarea = (visibles, tareas) => {
  const id = parseInt(
    prompt("Introduzca el NUMERO para verla o 0 para volver\n> "),
  );

  if (id === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  const elegida = visibles.find((t) => t.id === id);

  if (!elegida) {
    console.log("ERROR: ID no encontrado en esta lista");
    return tareas;
  }

  return detalleTarea(elegida, tareas);
};

export const mostrarTarea = (op, tareas) => {
  const filtro = FILTROS[op];
  if (!filtro) return tareas;

  const visibles = filtrarPorEstado(tareas, filtro.estado);

  console.log(filtro.titulo);
  console.log(formatearLista(visibles));

  if (visibles.length === 0) return tareas;

  console.log("\n¿Deseas ver los detalles de alguna?");
  return seleccionarTarea(visibles, tareas);
};
