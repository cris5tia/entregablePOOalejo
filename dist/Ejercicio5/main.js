"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Funciones_1 = require("./Funciones");
/* datos */
const cambios = [
    { tipo: "nombre" }, { tipo: "correo" }, { tipo: "contraseña" }, { tipo: "correo" }, { tipo: "correo" },
    { tipo: "contraseña" }
];
const resultado = (0, Funciones_1.contarCambios)(cambios);
/* mostrar */
console.log("ESTOS SON LOS CAMBIOS POR PARTE DEL USUARIO.");
console.log("nombre:", resultado.nombre, "veces");
console.log("correo:", resultado.correo, "veces");
console.log("contraseña:", resultado.contraseña, "veces");
