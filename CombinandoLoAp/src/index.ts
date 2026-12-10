import { prompt } from "./entrada/entrada";
import { cargarTareas, guardarTareas } from "./datos/almacenamiento";
import { buscarTarea } from "./funciones/buscarTarea";
import { crearTarea } from "./funciones/crearTarea";
import { mostrarTarea, OpcionFiltro } from "./funciones/mostrarTarea";
import { activas, construirTarea, Tarea } from "./tipos/tipos";
import { eliminarTarea } from "./funciones/eliminarTarea";
import { ordenarTareas } from "./funciones/ordenarTareas";

const RUTA = "./src/datos/tasks.json";

const construirTareas = (datos: Tarea[]): Tarea[] =>
  datos.map((t, i) => ({
    ...construirTarea(
      t.id ?? i + 1,
      t.titulo,
      t.descripcion ?? "",
      t.estado,
      t.dificultad,
    ),
    ...t,
    id: t.id ?? i + 1,
  }));

const siguienteId = (tareas: Tarea[]): number =>
  tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;

const esOpcionValida =
  (opciones: number[]) =>
  (n: number): boolean =>
    opciones.includes(n);

const pedirOpcion = (mensaje: string, opciones: number[]): number => {
  const op = parseInt(prompt(mensaje));

  if (esOpcionValida(opciones)(op)) return op;

  console.log("\nERROR: Opcion invalida, vuelva a elegir una opcion\n");
  return pedirOpcion(mensaje, opciones);
};

const MENU_PRINCIPAL =
  "[1] Ver mis tareas\n[2] Buscar una tarea\n[3] Agregar una tarea\n[4] Eliminar una tarea\n[5] Ordenar tareas\n[0] Salir\n> ";

const MENU_FILTRO =
  "[1] Todas\n[2] Pendiente\n[3] En curso\n[4] Terminadas\n[5] Canceladas\n[0] Volver\n> ";

const verTareas = (tareas: Tarea[]): Tarea[] => {
  console.log("¿Que tareas deseas ver?\n");
  const filtro = pedirOpcion(MENU_FILTRO, [0, 1, 2, 3, 4, 5]);

  if (filtro === 0) {
    console.log("\nVolviendo...\n");
    return tareas;
  }

  if (filtro >= 1 && filtro <= 5) {
    return mostrarTarea(filtro as OpcionFiltro, tareas);
  }

  return tareas;
};

const SIN_TAREAS = "\nNo tenes ninguna tarea cargada.";

// Recibe el estado actual y devuelve el estado final al salir
const ciclo = (tareas: Tarea[]): Tarea[] => {
  console.log("\n¿Que deseas hacer?\n");
  const op = pedirOpcion(MENU_PRINCIPAL, [0, 1, 2, 3, 4, 5]);
  const hayTareas = activas(tareas).length > 0;

  switch (op) {
    case 1:
      if (!hayTareas) {
        console.log(SIN_TAREAS);
        return ciclo(tareas);
      }
      return ciclo(verTareas(tareas));

    case 2:
      if (!hayTareas) {
        console.log(SIN_TAREAS);
      } else {
        buscarTarea(activas(tareas));
      }
      return ciclo(tareas);

    case 3:
      return ciclo(crearTarea(tareas, siguienteId(tareas)));

    case 4:
      if (!hayTareas) {
        console.log(SIN_TAREAS);
        return ciclo(tareas);
      }
      return ciclo(eliminarTarea(tareas));

    case 5:
      if (!hayTareas) {
        console.log(SIN_TAREAS);
      } else {
        ordenarTareas(tareas);
      }
      return ciclo(tareas);

    case 0:
      guardarTareas(RUTA, tareas);
      console.log("\nSaliendo del sistema...\n");
      return tareas;

    default:
      return tareas;
  }
};

//cargar las tareas guardadas y arrancar el menu con ellas
ciclo(construirTareas(cargarTareas(RUTA)));
