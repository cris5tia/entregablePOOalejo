import { contarCambios } from "./Funciones";
import { Usuario } from "./Usuario";
/* datos */
const cambios: Usuario[] = [
  { tipo: "nombre" },{ tipo: "correo" },{ tipo: "contraseña" },{ tipo: "correo" },{ tipo: "correo" },
  { tipo: "contraseña" }
];
const resultado = contarCambios(cambios);
/* mostrar */
console.log("ESTOS SON LOS CAMBIOS POR PARTE DEL USUARIO.");
console.log("nombre:", resultado.nombre, "veces");
console.log("correo:", resultado.correo, "veces");
console.log("contraseña:", resultado.contraseña, "veces");
