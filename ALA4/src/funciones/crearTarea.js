import { prompt } from "../entrada/entrada.js";
import { construirTarea, validarTarea, ESTADOS } from "../tipos/tipos.js";

const esTextoNoVacio = (texto) => texto !== "";

const esDificultadValida = (texto) => ["1", "2", "3"].includes(texto);

export const agregarTarea = (tareas, tarea) => [...tareas, tarea];

export const armarTarea = ({ id, nombre, desc, dificultad, vencimiento }) =>
  construirTarea({
    id,
    titulo: nombre,
    descripcion: desc,
    estado: ESTADOS.p,
    dificultad: Number(dificultad),
    vencimiento: vencimiento || null,
  });

//-- Funciones impuras ---
const pedirValido = (mensaje, esValido, msjError) => {
  const respuesta = prompt(mensaje);
  if (esValido(respuesta)) return respuesta;
  console.log(msjError);
  return pedirValido(mensaje, esValido, msjError);
};

export const crearTarea = (tareas, id) => {
  console.log("\nAGREGAR UNA TAREA\n");

  const nombre = pedirValido(
    "Ingrese el titulo de la tarea a realizar\n> ",
    esTextoNoVacio,
    "\nERROR: campo vacio, ingrese un titulo.",
  );

  const desc = prompt(`Ingrese la descripcion de "${nombre}"\n> `);

  const dificultad = pedirValido(
    `Ingrese la dificultad de "${nombre}" (1-3)\n> `,
    esDificultadValida,
    "\nERROR: dificultad invalida, ingrese un valor entre 1 y 3.",
  );

  const vencimiento = prompt(
    `Ingrese la fecha de vencimiento de "${nombre}" (YYYY-MM-DD) o dejar en blanco si no tiene\n> `,
  );

  const tarea = armarTarea({ id, nombre, desc, dificultad, vencimiento });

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
