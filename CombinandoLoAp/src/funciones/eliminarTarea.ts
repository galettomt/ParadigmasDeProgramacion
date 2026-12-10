import { prompt } from "../entrada/entrada";
import { marcarEliminada, activas } from "../tipos/tipos";
import { reemplazarTarea } from "./editarTarea";
import { Tarea } from "../tipos/tipos";

const confirmar = (mensaje: string) =>
  prompt(`${mensaje} (s/n)\n> `).toLowerCase() === "s";

export const eliminarTarea = (tareas: Tarea[]): Tarea[] => {
  const id = parseInt(
    prompt("Ingrese el ID de la tarea a eliminar (0 para volver)\n> "),
  );
  if (id === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  const tarea = activas(tareas).find((t) => t.id === id);

  if (!tarea) {
    console.log("\nERROR: No se encontró ninguna tarea con ese ID.\n");
    return tareas;
  }

  if (
    !confirmar(`Estas seguro que desea eliminar la tarea "${tarea.titulo}"?`)
  ) {
    console.log("\nEliminacion cancelada.\n");
    return tareas;
  }

  //Eliminacion Logica (soft delete): el registro se marca como eliminado pero no se quita de la estructura.
  console.log(`\nLa tarea "${tarea.titulo}" ha sido eliminada.\n`);
  return reemplazarTarea(
    tareas,
    marcarEliminada(tarea, new Date().toISOString()),
  );
};
