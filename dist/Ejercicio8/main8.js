"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Usuario_1 = require("./Usuario");
/* datos */
const Usuario = [
    { nombre: `Cristian`, edad: 35, rol: `admin`, activo: false },
    { nombre: `David`, edad: 18, rol: `visitante`, activo: true },
    { nombre: `Gimbuel`, edad: 27, rol: `editor`, activo: true },
    { nombre: `Cuevas`, edad: 10, rol: `editor`, activo: true },
    { nombre: `Sanchez`, edad: 40, rol: `admin`, activo: false },
];
/*mostarmos  */
const usuariosFiltra = (0, Usuario_1.filtrarUsu)(Usuario);
console.log(usuariosFiltra);
