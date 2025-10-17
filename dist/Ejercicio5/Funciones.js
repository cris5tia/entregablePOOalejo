"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contarCambios = contarCambios;
function contarCambios(cambios) {
    let nombre = 0;
    let correo = 0;
    let contraseña = 0;
    for (let cambio of cambios) {
        if (cambio.tipo === "nombre") {
            nombre++;
        }
        else if (cambio.tipo === "correo") {
            correo++;
        }
        else if (cambio.tipo === "contraseña") {
            contraseña++;
        }
    }
    return {
        nombre: nombre,
        correo: correo,
        contraseña: contraseña
    };
}
