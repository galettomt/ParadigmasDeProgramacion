import { prompt } from "../entrada/entrada";
import { validarTarea, Dificultad } from "../tarea/modeloTarea";
import { construirTarea } from "../tarea/construirTarea";
import { Tarea } from "../tarea/Tarea";

const esTextoNoVacio = (texto: string): boolean =>
  texto.trim() == "" && texto.trim().length <= 100;

const esDificultadValida = (texto: string): boolean =>
  ["1", "2", "3"].includes(texto);

export const agregarTarea = (tareas: Tarea[], tarea: Tarea): Tarea[] => [
  ...tareas,
  tarea,
];

export const armarTarea = ({
  id,
  nombre,
  descripcion,
  dificultad,
  vencimiento,
}: {
  id: number;
  nombre: string;
  descripcion: string;
  dificultad: Dificultad;
  vencimiento: string;
}): Tarea =>
  construirTarea(
    id,
    nombre,
    descripcion || null,
    "p",
    dificultad,
    vencimiento || null,
  );

const pedirValido = (
  mensaje: string,
  esValido: (texto: string) => boolean,
  mensajeError: string,
): string => {
  const respuesta = prompt(mensaje);
  if (esValido(respuesta)) return respuesta;
  console.log(mensajeError);
  return pedirValido(mensaje, esValido, mensajeError);
};

export const crearTarea = (tareas: Tarea[], id: number): Tarea[] => {
  console.log("\nAGREGAR UNA TAREA\n");

  const nombre = pedirValido(
    "Ingrese el titulo de la tarea a realizar\n> ",
    esTextoNoVacio,
    "\nERROR: campo vacio, ingrese un titulo.",
  );

  const descripcion = prompt(`Ingrese la descripcion de "${nombre}"\n> `);

  const dificultad = pedirValido(
    `Ingrese la dificultad de "${nombre}" (1-3)\n> `,
    esDificultadValida,
    "\nERROR: dificultad invalida, ingrese un valor entre 1 y 3.",
  );

  const vencimiento = prompt(
    `Ingrese la fecha de vencimiento de "${nombre}" (YYYY-MM-DD) o dejar en blanco si no tiene\n> `,
  );

  const tarea = armarTarea({
    id,
    nombre,
    descripcion,
    dificultad: Number(dificultad) as Dificultad,
    vencimiento,
  });

  if (!validarTarea(tarea)) {
    console.log(
      "\nERROR: Los datos de la tarea no son validos. No se pudo crear.",
    );
    return tareas;
  }

  console.log(
    "\n¡Tarea agregada correctamente!\nVolviendo al menu principal...",
  );
  return agregarTarea(tareas, tarea);
};
