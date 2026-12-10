import { prompt } from "../entrada/entrada";
import { obtenerEstado, Tarea } from "../tipos/tipos";

export const filtrarPorTitulo = (tareas: Tarea[], busqueda: string): Tarea[] =>
  tareas.filter((tarea) =>
    tarea.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );

const generarLineaTarea = (tarea: Tarea): string => {
  return `[${tarea.id}] ${tarea.titulo} | Estado: ${obtenerEstado(tarea.estado)}`;
};

const generarVistaResultados = (tareas: Tarea[]): string =>
  tareas.length === 0
    ? "No hay tareas relacionadas con la busqueda\n"
    : [
        "Estas son las tareas relacionadas\n",
        ...tareas.map(generarLineaTarea),
      ].join("\n");

export const buscarTarea = (tareas: Tarea[]): void => {
  const busqueda = prompt("Ingrese el titulo de la tarea a buscar: ");
  const resultados = filtrarPorTitulo(tareas, busqueda);

  console.log(generarVistaResultados(resultados));
};
