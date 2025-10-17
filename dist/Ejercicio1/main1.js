"use strict";
const tareas = [
    { id: 1, descripcion: 'Hacer los 10 ejercicio de alejo', completada: false, estado: 'pendiente' },
    { id: 2, descripcion: 'ir a coger el bus', completada: false, estado: 'progreso' }
];
console.log("Tareas pendientes o en progreso:");
tareas.forEach(tarea => {
    console.log(`${tarea.descripcion} (${tarea.estado})`);
});
