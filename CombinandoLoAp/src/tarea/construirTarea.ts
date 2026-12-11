import { Dificultad, Estado } from "./modeloTarea";
import { Tarea } from "./Tarea";

/**
 * Funcion impura (por Date)
 * Construye una nueva tarea con los datos proporcionados
 * La fecha de creacion se establece automaticamente
 *
 * @param id Identificador unico de la tarea
 * @param titulo Titulo de la tarea
 * @param descripcion Descripcion de la tarea, o null si no tiene
 * @param estado Estado inicial de la tarea
 * @param dificultad Nivel de dificultad de la tarea
 * @param vencimiento Fecha limite, o null si no tiene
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
