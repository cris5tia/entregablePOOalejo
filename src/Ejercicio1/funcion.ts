import { tarea } from "./tarea";

export function filtrarTareas(tareas: tarea[]): tarea[] {
  return tareas.filter(
    (tarea) => tarea.estado === "pendiente" || tarea.estado === "progreso"
  );
}
