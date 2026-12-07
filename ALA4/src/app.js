import { prompt } from "./entrada/entrada.js";
import { cargarTareas, guardarTareas } from "./datos/almacenamiento.js";
import { buscarTarea } from "./funciones/buscarTarea.js";
import { crearTarea } from "./funciones/crearTarea.js";
import { mostrarTarea } from "./funciones/mostrarTarea.js";
import { construirTarea } from "./tipos/tipos.js";

const RUTA = "./datos/tasks.json";

const construirTareas = (datos) =>
  datos.map((t, i) => construirTarea({ ...t, id: i + 1 }));

const siguienteId = (tareas) =>
  tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;

const esOpcionValida = (opciones) => (n) => opciones.includes(n);

const pedirOpcion = (mensaje, opciones) => {
  const op = parseInt(prompt(mensaje));
  if (esOpcionValida(opciones)(op)) return op;
  console.log("\nERROR: Opcion invalida, vuelva a elegir una opcion\n");
  return pedirOpcion(mensaje, opciones);
};

const MENU_PRINCIPAL =
  "[1] Ver mis tareas\n[2] Buscar una tarea\n[3] Agregar una tarea\n[0] Salir\n> ";

const MENU_FILTRO =
  "[1] Todas\n[2] Pendiente\n[3] En curso\n[4] Terminadas\n[5] Canceladas\n[0] Volver\n> ";

const verTareas = (tareas) => {
  console.log("¿Que tareas deseas ver?\n");
  const filtro = pedirOpcion(MENU_FILTRO, [0, 1, 2, 3, 4, 5]);

  if (filtro === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  return mostrarTarea(filtro, tareas) ?? tareas;
};

const SIN_TAREAS = "\nNo tenes ninguna tarea cargada.";

// Recibe el estado actual y devuelve el estado final al salir
const ciclo = (tareas) => {
  console.log("\n¿Que deseas hacer?\n");
  const op = pedirOpcion(MENU_PRINCIPAL, [0, 1, 2, 3]);

  switch (op) {
    case 1:
      if (tareas.length === 0) {
        console.log(SIN_TAREAS);
        return ciclo(tareas);
      }
      return ciclo(verTareas(tareas));

    case 2:
      if (tareas.length === 0) {
        console.log(SIN_TAREAS);
      } else {
        buscarTarea(tareas);
      }
      return ciclo(tareas);

    case 3:
      return ciclo(crearTarea(tareas, siguienteId(tareas)));

    case 0:
      guardarTareas(RUTA, tareas);
      console.log("\nSaliendo del sistema...\n");
      return tareas;
  }
};

//cargar las tareas guardadas y arrancar el menu con ellas
ciclo(construirTareas(cargarTareas(RUTA)));
