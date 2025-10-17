export interface tarea {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: "pendiente" | "progreso" | "finalizado";
}
