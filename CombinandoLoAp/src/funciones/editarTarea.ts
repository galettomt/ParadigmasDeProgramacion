import { prompt } from "../entrada/entrada";
import { Tarea, Estado, Dificultad } from "../tipos/tipos";
import { validarDificultad, ESTADOS } from "../tipos/tipos";

export const buscarPorId = (tareas: Tarea[], id: number): Tarea | undefined =>
  tareas.find((t) => t.id === id);

const esVacio = (texto: string): boolean => texto === "";
const esEstadoValido = (texto: string): boolean =>
  Object.keys(ESTADOS).includes(texto);
const esDificultadValida = (texto: string): boolean =>
  validarDificultad(Number(texto));

// Cada función devuelve SOLO lo que cambia ({} si no hay cambio)
const cambioDescripcion = (texto: string): {} | { descripcion: string } =>
  esVacio(texto) ? {} : { descripcion: texto.trim() === "" ? "" : texto };

const cambioEstado = (texto: string): {} | { estado: Estado } =>
  esVacio(texto) ? {} : { estado: texto as Estado }; //as -> texto corresponde al tipo Estado

const cambioDificultad = (texto: string): {} | { dificultad: Dificultad } =>
  esVacio(texto) ? {} : { dificultad: Number(texto) };

export const aplicarCambios = (
  tarea: Tarea,
  cambios: {
    titulo?: string; //?opcional
    descripcion?: string;
    estado?: Estado;
    dificultad?: Dificultad;
  },
  fecha: string,
): Tarea =>
  Object.keys(cambios).length === 0
    ? tarea
    : { ...tarea, ...cambios, ultimaEdicion: fecha };

export const reemplazarTarea = (tareas: Tarea[], nueva: Tarea): Tarea[] =>
  tareas.map((t) => (t.id === nueva.id ? nueva : t));

// Acepta vacio (= no cambiar) o una respuesta valida; si no, repregunta
const pedirOpcional = (
  mensaje: string,
  esValido: (texto: string) => boolean,
  mensajeError: string,
): string => {
  const respuesta = prompt(mensaje);
  if (esVacio(respuesta) || esValido(respuesta)) return respuesta;
  console.log(mensajeError);
  return pedirOpcional(mensaje, esValido, mensajeError);
};

const pedirTitulo = (): {} | { titulo: string } => {
  const texto: string = prompt("Ingresa el titulo: ");
  const limpio = texto.trim();

  if (esVacio(texto)) return {}; // no cambiar
  if (limpio === "") {
    console.log("Se mantendra el titulo anterior");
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

  const cambios = {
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

  const editada = aplicarCambios(tarea, cambios, new Date().toISOString());

  console.log(
    editada === tarea ? "\nNo hubo cambios!" : "\n¡Tarea Actualizada!",
  );

  return reemplazarTarea(tareas, editada);
};
