import { Dificultad, Estado } from "./modeloTarea";
import { Tarea } from "./Tarea";

/**
 * Construye una nueva tarea con los datos proporcionados.
 * La fecha de creación se establece automáticamente.
 *
 * @param id Identificador único de la tarea
 * @param titulo Título de la tarea
 * @param descripcion Descripción de la tarea, o null si no tiene
 * @param estado Estado inicial de la tarea
 * @param dificultad Nivel de dificultad de la tarea
 * @param vencimiento Fecha límite, o null si no tiene
 * @returns Una nueva instancia de Tarea
 */
export const construirTarea = (
  id: number,
  titulo: string,
  descripcion: string | null,
  estado: Estado,
  dificultad: Dificultad,
  vencimiento: string | null = null,
): Tarea =>
  new Tarea(
    id,
    titulo,
    descripcion,
    estado,
    dificultad,
    new Date().toISOString(),
    null,
    vencimiento,
    false,
  );
