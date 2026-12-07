import { prompt } from "../entrada/entrada.js";
import { validarDificultad, construirTarea, ESTADOS } from "../tipos/tipos.js";

export const buscarPorId = (tareas, id) => tareas.find((t) => t.id === id);

const esVacio = (texto) => texto === "";
const esEstadoValido = (texto) => Object.keys(ESTADOS).includes(texto);
const esDificultadValida = (texto) => validarDificultad(Number(texto));

// Cada función devuelve SOLO lo que cambia ({} si no hay cambio)
const cambioDescripcion = (texto) =>
  esVacio(texto) ? {} : { descripcion: texto.trim() === "" ? "" : texto };

const cambioEstado = (texto) =>
  esVacio(texto) ? {} : { estado: ESTADOS[texto] };

const cambioDificultad = (texto) =>
  esVacio(texto) ? {} : { dificultad: Number(texto) };

export const aplicarCambios = (tarea, cambios, fecha) =>
  Object.keys(cambios).length === 0
    ? tarea
    : construirTarea({ ...tarea, ...cambios, ultimaEdicion: fecha });

export const reemplazarTarea = (tarea, nueva) =>
  tarea.map((t) => (t.id === nueva.id ? nueva : t));

// Acepta vacio (= no cambiar) o una respuesta valida; si no, repregunta
const pedirOpcional = (mensaje, esValido, mensajeError) => {
  const respuesta = prompt(mensaje);
  if (esVacio(respuesta) || esValido(respuesta)) return respuesta;
  console.log(mensajeError);
  return pedirOpcional(mensaje, esValido, mensajeError);
};

const pedirTitulo = () => {
  const texto = prompt("Ingresa el titulo: ");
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

export const editarTarea = (id, tareas) => {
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
        (t) => esEstadoValido(t.toLowerCase()),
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
