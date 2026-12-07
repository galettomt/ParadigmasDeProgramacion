import fs from "fs";
import { validarTarea } from "../tipos/tipos.js";

export const filtrarValidas = (tareas) => tareas.filter(validarTarea);

export const resumenCarga = (leidas, validas) =>
  `\nLeidas: ${leidas} | Validas: ${validas} | Omitidas: ${leidas - validas}`;

export const formatoArchivo = (tarea) => ({
  titulo: tarea.titulo,
  descripcion: tarea.descripcion ?? null,
  estado: tarea.estado,
  creacion: tarea.creacion,
  ultimaEdicion: tarea.ultimaEdicion ?? null,
  vencimiento: tarea.vencimiento ?? null,
  dificultad: Number(tarea.dificultad),
});

export const serializarTareas = (tareas) =>
  JSON.stringify(tareas.map(formatoArchivo), null, 2);

export const cargarTareas = (rutaArchivo = "tasks.json") => {
  try {
    const data = fs.readFileSync(rutaArchivo, "utf-8");
    const tareasRaw = JSON.parse(data);
    const validas = filtrarValidas(tareasRaw);

    console.log(resumenCarga(tareasRaw.length, validas.length));
    return validas;
  } catch (error) {
    if (error.code === "ENOENT") {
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

export const guardarTareas = (rutaArchivo, tareas) => {
  fs.writeFileSync(rutaArchivo, serializarTareas(tareas), "utf-8");
  console.log("[OK] tasks.json actualizado correctamente en disco.");
};
