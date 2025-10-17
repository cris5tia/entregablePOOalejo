"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filtrarUsu = filtrarUsu;
/* metodo */
function filtrarUsu(Usuario) {
    return Usuario.filter(Usuario => Usuario.edad >= 18 && Usuario.activo === true && Usuario.rol !== `visitante`);
}
