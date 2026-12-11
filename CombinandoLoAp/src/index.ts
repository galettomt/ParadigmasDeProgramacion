import { prompt } from "./entrada/entrada";
import { cargarTareas, guardarTareas } from "./datos/almacenamiento";
import { buscarTarea } from "./funciones/buscarTarea";
import { crearTarea } from "./funciones/crearTarea";
import { mostrarTarea, OpcionFiltro } from "./funciones/mostrarTarea";
import { activas } from "./tarea/modeloTarea";
import { Tarea } from "./tarea/Tarea";
import { eliminarTarea } from "./funciones/eliminarTarea";
import { ordenarTareas } from "./funciones/ordenarTareas";
import {
  mostrarEstadistica,
  OpcionEstadistica,
} from "./funciones/estadisticasTarea";

const RUTA = "./src/datos/tasks.json";

/**
 * FUNCION PURA
 * Calcula el siguiente identificador disponible
 * @param tareas Lista de tareas existentes
 * @returns El identificador siguiente al mayor ID registrado
 */
const siguienteId = (tareas: Tarea[]): number =>
  tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;

// ==================== FUNCIONES IMPURAS ====================
/**
 * Solicita al usuario una opcion hasta recibir una de las permitidas
 * @param mensaje Mensaje que se muestra al solicitar la opcion
 * @param opciones Lista de opciones validas
 * @returns Opcion seleccionada por el usuario
 */
const pedirOpcion = (mensaje: string, opciones: number[]): number => {
  const op = parseInt(prompt(mensaje));

  if (opciones.includes(op)) return op;

  console.log("\nERROR: Opcion invalida, vuelva a elegir una opcion\n");
  return pedirOpcion(mensaje, opciones);
};

const MENU_PRINCIPAL =
  "[1] Ver mis tareas\n[2] Buscar una tarea\n[3] Agregar una tarea\n[4] Eliminar una tarea\n[5] Ordenar tareas\n[6] Estadisticas de tareas\n[0] Salir\n> ";

const MENU_FILTRO =
  "[1] Todas\n[2] Pendiente\n[3] En curso\n[4] Terminadas\n[5] Canceladas\n[0] Volver\n> ";

/**
 * Permite seleccionar un filtro y consultar las tareas correspondientes
 * @param tareas Lista de tareas disponibles
 * @returns Lista de tareas luego de la posible edicion
 */
const verTareas = (tareas: Tarea[]): Tarea[] => {
  console.log("¿Que tareas deseas ver?\n");
  const filtro = pedirOpcion(MENU_FILTRO, [0, 1, 2, 3, 4, 5]);

  if (filtro === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  return mostrarTarea(filtro as OpcionFiltro, tareas);
};

const MENU_ESTADISTICAS =
  "[1] Cantidad total de tareas\n[2] Porcentaje/Cantidad de tareas en cada estado\n[3] Porcentaje/Cantidad de tareas segun cada dificultad\n[0] Volver\n> ";

/**
 * Permite seleccionar y mostrar una estadistica de las tareas
 * @param tareas Lista de tareas disponibles
 * @returns Lista de tareas sin modificaciones
 */
const verEstadisticas = (tareas: Tarea[]): Tarea[] => {
  console.log("\nESTADISTICAS\n");
  const op = pedirOpcion(MENU_ESTADISTICAS, [0, 1, 2, 3]);

  if (op === 0) {
    console.log("Volviendo...\n");
    return tareas;
  }

  return mostrarEstadistica(op as OpcionEstadistica, tareas);
};

const SIN_TAREAS = "\nNo tenes ninguna tarea cargada.";

// Recibe el estado actual y devuelve el estado final al salir
/**
 * Ejecuta el menu principal y coordina las operaciones del sistema
 * @param tareasIniciales Lista de tareas cargadas al iniciar el programa
 */
const ciclo = (tareasIniciales: Tarea[]): Tarea[] => {
  let tareas = tareasIniciales;
  let salir = false;

  while (!salir) {
    console.log("\n¿Que deseas hacer?\n");
    const op = pedirOpcion(MENU_PRINCIPAL, [0, 1, 2, 3, 4, 5, 6]);
    const hayTareas = activas(tareas).length > 0;

    switch (op) {
      case 1:
        if (!hayTareas) {
          console.log(SIN_TAREAS);
        } else {
          tareas = verTareas(tareas);
        }
        break;

      case 2:
        if (!hayTareas) {
          console.log(SIN_TAREAS);
        } else {
          buscarTarea(tareas);
        }
        break;

      case 3:
        tareas = crearTarea(tareas, siguienteId(tareas));
        break;

      case 4:
        if (!hayTareas) {
          console.log(SIN_TAREAS);
        } else {
          tareas = eliminarTarea(tareas);
        }
        break;

      case 5:
        if (!hayTareas) {
          console.log(SIN_TAREAS);
        } else {
          ordenarTareas(tareas);
        }
        break;

      case 6:
        if (!hayTareas) {
          console.log(SIN_TAREAS);
        } else {
          tareas = verEstadisticas(tareas);
        }

        break;

      case 0:
        guardarTareas(RUTA, tareas);
        console.log("\nSaliendo del sistema...\n");
        salir = true;
        break;
    }
  }
  return tareas;
};

//cargar las tareas guardadas y arrancar el menu con ellas
ciclo(cargarTareas(RUTA));
