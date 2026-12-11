import { prompt } from "../entrada/entrada";
import { validarTarea, Dificultad } from "../tarea/modeloTarea";
import { construirTarea } from "../tarea/construirTarea";
import { Tarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Comprueba que un texto no este vacio y no supere los 100 caracteres
 * @param texto Texto que se desea validar
 * @returns true si cumple las condiciones; false en caso contrario
 */
const esTextoNoVacio = (texto: string): boolean =>
  texto.trim() !== "" && texto.trim().length <= 100;

/**
 * Comprueba si el valor ingresado corresponde a una dificultad disponible
 * @param texto Valor ingresado por el usuario
 * @returns true si es 1, 2 o 3; false en caso contrario
 */
const esDificultadValida = (texto: string): boolean =>
  ["1", "2", "3"].includes(texto);

/**
 * Agrega una tarea a una lista sin modificar el array original
 * @param tareas Lista actual de tareas
 * @param tarea Nueva tarea que se desea incorporar
 * @returns Nueva lista con la tarea agregada
 */
export const agregarTarea = (tareas: Tarea[], tarea: Tarea): Tarea[] => [
  ...tareas,
  tarea,
];

// ==================== FUNCIONES IMPURAS ====================
/**
 * Construye una tarea a partir de los datos proporcionados
 * Convierte los campos opcionales vacíos en null
 * @param datos Información necesaria para construir la tarea
 * @returns Nueva instancia de Tarea
 */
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

/**
 * Solicita un dato al usuario y repite la solicitud hasta recibir uno valido
 * @param mensaje Mensaje que se muestra al usuario
 * @param validar Funcion que determina si la respuesta es valida
 * @param error Mensaje que se muestra cuando la respuesta es invalida
 * @returns Respuesta ingresada por el usuario que supera la validacion
 */
const pedirValido = (
  mensaje: string,
  validar: (texto: string) => boolean,
  error: string,
): string => {
  const respuesta = prompt(mensaje);
  if (validar(respuesta)) return respuesta;
  console.log(error);
  return pedirValido(mensaje, validar, error);
};

/**
 * Solicita los datos necesarios para crear una tarea y la agrega a la lista.
 * Si los datos no son validos, conserva la lista original.
 * @param tareas Lista actual de tareas.
 * @param id Identificador que se asignará a la nueva tarea.
 * @returns Lista de tareas actualizada.
 */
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
