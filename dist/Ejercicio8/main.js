"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Usuario_1 = require("./Usuario");
/* datos */
const Usuario = [
    { nombre: `Cristian`, edad: 13, rol: `admin`, activo: true },
    { nombre: `David`, edad: 18, rol: `admin`, activo: true },
    { nombre: `Gimbuel`, edad: 27, rol: `admin`, activo: true },
    { nombre: `Cuevas`, edad: 10, rol: `admin`, activo: true },
    { nombre: `Sanchez`, edad: 40, rol: `admin`, activo: true },
];
/*mostarmos  */
const usuariosFiltra = (0, Usuario_1.filtrarUsu)(Usuario);
console.log(usuariosFiltra);
