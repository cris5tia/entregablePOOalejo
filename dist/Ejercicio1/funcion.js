"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filtrarTareas = filtrarTareas;
function filtrarTareas(tareas) {
    return tareas.filter((tarea) => tarea.estado === "pendiente" || tarea.estado === "progreso");
}
