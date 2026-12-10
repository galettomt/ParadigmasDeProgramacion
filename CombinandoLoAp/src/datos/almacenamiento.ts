import fs from "fs";
import { validarTarea, Tarea } from "../tipos/tipos";

export const filtrarValidas = (tareas: Tarea[]): Tarea[] =>
  tareas.filter(validarTarea);

export const resumenCarga = (leidas: number, validas: number): string =>
  `\nLeidas: ${leidas} | Validas: ${validas} | Omitidas: ${leidas - validas}`;

export const formatoArchivo = (tarea: Tarea): Tarea => ({
  id: tarea.id,
  titulo: tarea.titulo,
  descripcion: tarea.descripcion ?? null,
  estado: tarea.estado,
  dificultad: tarea.dificultad,
  creacion: tarea.creacion,
  ultimaEdicion: tarea.ultimaEdicion ?? null,
  vencimiento: tarea.vencimiento ?? null,
  eliminada: tarea.eliminada ?? false,
});

export const serializarTareas = (tareas: Tarea[]): string =>
  JSON.stringify(tareas.map(formatoArchivo), null, 2);

export const cargarTareas = (rutaArchivo = "tasks.json"): Tarea[] => {
  try {
    const data = fs.readFileSync(rutaArchivo, "utf-8");
    const tareasRaw = JSON.parse(data);
    const validas = filtrarValidas(tareasRaw);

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

export const guardarTareas = (rutaArchivo: string, tareas: Tarea[]): void => {
  fs.writeFileSync(rutaArchivo, serializarTareas(tareas), "utf-8");
  console.log("[OK] tasks.json actualizado correctamente en disco.");
};
