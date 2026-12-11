import { prompt } from "../entrada/entrada";
import {
  Estado,
  Dificultad,
  validarDificultad,
  ESTADOS,
} from "../tarea/modeloTarea";
import { Tarea, CambiosTarea } from "../tarea/Tarea";

// ==================== FUNCIONES PURAS ====================
/**
 * Busca una tarea mediante su identificador
 * @param tareas Lista de tareas donde se realiza la busqueda
 * @param id Identificador de la tarea buscada
 * @returns La tarea encontrada; undefined si no existe
 */
export const buscarPorId = (tareas: Tarea[], id: number): Tarea | undefined =>
  tareas.find((t) => t.id === id && t.estaActiva);

/**
 * Comprueba si un texto esta vacio
 * @param texto Texto que se desea comprobar
 * @returns true si esta vacio; false en caso contrario
 */
const esVacio = (texto: string): boolean => texto === "";

/**
 * Comprueba si un texto corresponde a un estado disponible
 * @param texto Estado que se desea validar
 * @returns true si el estado es valido; false en caso contrario
 */
const esEstadoValido = (texto: string): boolean =>
  Object.keys(ESTADOS).includes(texto);

/**
 * Comprueba si un texto representa una dificultad valida.
 * @param texto Valor ingresado por el usuario.
 * @returns true si representa una dificultad disponible; false en caso contrario.
 */
const esDificultadValida = (texto: string): boolean =>
  validarDificultad(Number(texto));

// Cada función devuelve SOLO lo que cambia ({} si no hay cambio)
/**
 * Genera el cambio de descripcion si se ingreso un nuevo valor.
 * @param texto Nueva descripcion
 * @returns Objeto con la descripcion modificada o un objeto vacio
 */
const cambioDescripcion = (texto: string) =>
  esVacio(texto) ? {} : { descripcion: texto.trim() };

const cambioEstado = (texto: string): {} | { estado: Estado } =>
  esVacio(texto) ? {} : { estado: texto as Estado }; //as -> texto corresponde al tipo Estado

/**
 * Genera el cambio de dificultad si se ingreso un nuevo valor
 * @param texto Nueva dificultad
 * @returns Objeto con la dificultad modificada o un objeto vacio
 */
const cambioDificultad = (texto: string) =>
  esVacio(texto) ? {} : { dificultad: Number(texto) as Dificultad };

// ==================== FUNCIONES PURAS ====================
/**
 * Solicita un dato opcional y repite la solicitud hasta recibir uno valido
 * Permite dejar el campo vacio para conservar su valor actual
 * @param mensaje Mensaje que se muestra al usuario
 * @param validar Función que comprueba si la respuesta es valida
 * @param error Mensaje que se muestra cuando la respuesta es invalida
 * @returns Respuesta ingresada por el usuario
 */
const pedirOpcional = (
  mensaje: string,
  validar: (texto: string) => boolean,
  error: string,
): string => {
  const respuesta = prompt(mensaje);

  if (esVacio(respuesta) || validar(respuesta)) return respuesta;

  console.log(error);
  return pedirOpcional(mensaje, validar, error);
};

type CambioTitulo = {
  titulo?: string;
};

/**
 * Solicita un nuevo titulo y comprueba que cumpla las condiciones establecidas
 * @returns Objeto con el nuevo titulo o un objeto vacio si no se modifica
 */
const pedirTitulo = (): CambioTitulo => {
  const texto: string = prompt("Ingresa el titulo: ");
  const limpio = texto.trim();

  if (limpio === "") {
    if (!esVacio(texto)) {
      console.log("Se mantendra el titulo anterior");
    }
    return {};
  }

  if (limpio.length > 100) {
    console.log(
      "Error: El titulo no puede tener mas de 100 caracteres, se mantendra el titulo anterior",
    );
    return {};
  }

  return { titulo: limpio };
};

/**
 * Permite modificar los atributos de una tarea existente
 * Solicita los nuevos valores, valida las respuestas y aplica los cambios
 * @param id Identificador de la tarea que se desea editar
 * @param tareas Lista de tareas que contiene la tarea a modificar
 * @returns Lista de tareas, con la tarea modificada si hubo cambios
 */
export const editarTarea = (id: number, tareas: Tarea[]): Tarea[] => {
  const tarea = buscarPorId(tareas, id);

  if (!tarea) {
    console.log("ERROR: ID no encontrado");
    return tareas;
  }

  console.log("\nEstas editando la tarea ", tarea.titulo);
  console.log(
    "- Si deseas mantener los valores de un atributo, simplemente dejalo en blanco",
  );
  console.log("- Si deseas dejar en blanco un atributo, escribe un espacio");

  const cambios: CambiosTarea = {
    ...pedirTitulo(),
    ...cambioDescripcion(
      pedirOpcional(
        "Ingresa la descripcion: ",
        () => true,
        "Error: descripcion invalida",
      ),
    ),
    ...cambioEstado(
      pedirOpcional(
        "Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ",
        (tarea) => esEstadoValido(tarea.toLowerCase()),
        "Error: Opcion invalida",
      ).toLowerCase(),
    ),
    ...cambioDificultad(
      pedirOpcional(
        "Dificultad ([1] / [2] / [3]): ",
        esDificultadValida,
        "Error: Opcion invalida",
      ),
    ),
  };

  if (Object.keys(cambios).length === 0) {
    console.log("\nNo hubo cambios!");
    return tareas;
  }

  tarea.actualizar(cambios, new Date().toISOString());

  console.log("\n¡Tarea Actualizada!");

  return tareas;
};
