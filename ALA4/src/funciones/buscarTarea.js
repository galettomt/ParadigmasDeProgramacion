import { prompt } from "../entrada/entrada.js";
import { obtenerEstado } from "../tipos/tipos.js";

export const filtrarPorTitulo = (tareas, busqueda) =>
  tareas.filter((tarea) =>
    tarea.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );

const formatearTarea = (tarea) => {
  return `[${tarea.id}] ${tarea.titulo} | Estado: ${obtenerEstado(tarea)}`;
};

const formatearResultados = (tareas) =>
  tareas.length === 0
    ? "No hay tareas relacionadas con la busqueda\n"
    : [
        "Estas son las tareas relacionadas\n",
        ...tareas.map(formatearTarea),
      ].join("\n");

export const buscarTarea = (tareas) => {
  const busqueda = prompt("Ingrese el titulo de la tarea a buscar: ");
  const resultados = filtrarPorTitulo(tareas, busqueda);

  console.log(formatearResultados(resultados));
};
