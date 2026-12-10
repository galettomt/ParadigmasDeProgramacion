import { Dificultad, Estado } from "./modeloTarea";
import { Tarea } from "./Tarea";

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
