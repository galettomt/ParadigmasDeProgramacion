import fs from "fs";
import { validarTarea } from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Filtra las tareas y conserva unicamente las que cumplen las validaciones
 * @param tareas Lista de tareas a validar
 * @returns Nueva lista con las tareas validas
 */
export const filtrarValidas = (tareas: Tarea[]): Tarea[] =>
  tareas.filter(validarTarea);

/**
 * Genera un resumen de las tareas leidas, validas y omitidas
 * @param leidas Cantidad total de tareas leidas
 * @param validas Cantidad de tareas que superaron las validaciones
 * @returns Texto con el resumen de carga
 */
export const resumenCarga = (leidas: number, validas: number): string =>
  `\nLeidas: ${leidas} | Validas: ${validas} | Omitidas: ${leidas - validas}`;

/**
 * Convierte una instancia de Tarea en un objeto plano para guardarlo en JSON
 * @param tarea Tarea que se desea transformar
 * @returns Objeto con los datos serializables de la tarea
 */
export const formatoArchivo = (tarea: Tarea) => ({
  id: tarea.id,
  titulo: tarea.titulo,
  descripcion: tarea.descripcion,
  estado: tarea.estado,
  dificultad: tarea.dificultad,
  creacion: tarea.creacion,
  ultimaEdicion: tarea.ultimaEdicion,
  vencimiento: tarea.vencimiento,
  eliminada: tarea.eliminada,
});

/**
 * Reconstruye una instancia de Tarea a partir de datos obtenidos del archivo
 * @param datos Datos almacenados que representan una tarea
 * @returns Nueva instancia de Tarea
 */
export const reconstruirTarea = (datos: any): Tarea =>
  new Tarea(
    datos.id,
    datos.titulo,
    datos.descripcion,
    datos.estado,
    datos.dificultad,
    datos.creacion,
    datos.ultimaEdicion,
    datos.vencimiento,
    datos.eliminada,
  );

/**
 * Convierte una lista de tareas en una cadena JSON formateada
 * @param tareas Lista de tareas que se desea convertir
 * @returns Cadena JSON con los datos de las tareas
 */
export const convertirTareasAJSON = (tareas: Tarea[]): string =>
  JSON.stringify(tareas.map(formatoArchivo), null, 2);

// ==================== FUNCIONES IMPURAS ====================
/**
 * Lee las tareas desde un archivo, reconstruye sus instancias y filtra las invalidas
 * Si el archivo no existe, devuelve una lista vacia
 * @param rutaArchivo Ruta del archivo JSON que se lee
 * @returns Lista de tareas validas cargadas
 */
export const cargarTareas = (rutaArchivo = "tasks.json"): Tarea[] => {
  try {
    const data = fs.readFileSync(rutaArchivo, "utf-8");
    const tareasRaw = JSON.parse(data);

    const reconstruidas = tareasRaw.map(reconstruirTarea);
    const validas = filtrarValidas(reconstruidas);

    console.log(resumenCarga(tareasRaw.length, validas.length));
    return validas;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      console.log("Archivo no encontrado. Iniciando array vacío.");
      return [];
    }

    // JSON mal formado: se informa y se relanza el error
    if (error instanceof SyntaxError) {
      console.error(
        "El archivo tasks.json contiene JSON dañado o mal formado.",
      );
    }
    throw error;
  }
};

/**
 * Serializa y guarda las tareas en un archivo JSON
 * @param rutaArchivo Ruta del archivo donde se guardaran las tareas
 * @param tareas Lista de tareas que se desea guardar
 */
export const guardarTareas = (rutaArchivo: string, tareas: Tarea[]): void => {
  fs.writeFileSync(rutaArchivo, convertirTareasAJSON(tareas), "utf-8");
  console.log("[OK] tasks.json actualizado correctamente en disco.");
};
