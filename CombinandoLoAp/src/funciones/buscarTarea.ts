import { prompt } from "../entrada/entrada";
import { obtenerEstado, activas } from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Filtra las tareas en donde el titulo contiene el texto buscado
 * La busqueda no distingue entre mayusculas y minusculas
 * @param tareas Lista de tareas donde se realiza la busqueda
 * @param busqueda Texto que se desea encontrar
 * @returns Nueva lista con las tareas que coincidieron
 */
export const filtrarPorTitulo = (tareas: Tarea[], busqueda: string): Tarea[] =>
  tareas.filter((tarea) =>
    tarea.titulo.toLowerCase().includes(busqueda.toLowerCase()),
  );

/**
 * Genera una linea de texto con el identificador, titulo y estado de una tarea
 * @param tarea Tarea que se desea representar
 * @returns Texto con los datos principales de la tarea
 */
const generarLineaTarea = (tarea: Tarea): string => {
  return `[${tarea.id}] ${tarea.titulo} | Estado: ${obtenerEstado(tarea.estado)}`;
};

/**
 * Genera la vista de los resultados de busqueda
 * Si no hay coincidencias, muestra un mensaje
 * @param tareas Lista de tareas encontradas
 * @returns Texto con los resultados de la busqueda
 */
const generarVistaResultados = (tareas: Tarea[]): string =>
  tareas.length === 0
    ? "No hay tareas relacionadas con la busqueda\n"
    : [
        "Estas son las tareas relacionadas\n",
        ...tareas.map(generarLineaTarea),
      ].join("\n");

/**
 * FUNCION IMPURA
 * Solicita un titulo al usuario, busca coincidencias y muestra los resultados
 * Solamente considera las tareas que no fueron eliminadas
 * @param tareas Lista de tareas donde se realiz la busqueda
 */
export const buscarTarea = (tareas: Tarea[]): void => {
  const busqueda = prompt("Ingrese el titulo de la tarea a buscar: ");
  const resultados = filtrarPorTitulo(activas(tareas), busqueda);

  console.log(generarVistaResultados(resultados));
};
