import { prompt } from "../entrada/entrada";
import { activas } from "../tarea/modeloTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES IMPURAS ====================
/**
 * Solicita confirmacion al usuario mediante una respuesta afirmativa o negativa
 * @param mensaje Mensaje que se mostrara antes de solicitar la confirmacion
 * @returns true si el usuario responde "s"; false en caso contrario
 */
const confirmar = (mensaje: string) =>
  prompt(`${mensaje} (s/n)\n> `).toLowerCase() === "s";

/**
 * Permite eliminar logicamente una tarea despues de confirmar la operacion
 * La tarea permanece en el arreglo, pero queda marcada como eliminada
 *
 * @param tareas Lista de tareas disponibles
 * @returns La lista de tareas con la modificación realizada
 */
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
  tarea.marcarEliminada(new Date().toISOString());

  console.log(`\nLa tarea "${tarea.titulo}" ha sido eliminada.\n`);

  return tareas;
};
