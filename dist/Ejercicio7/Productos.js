"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bajo = bajo;
;
/* metodo */
function bajo(Productos) {
    if (Productos.categoria === `alimentos`) {
        return Productos.cantidad < 20;
    }
    else if (Productos.categoria === `tecnologia`) {
        return Productos.cantidad < 5;
    }
    else if (Productos.categoria === `papeleria`) {
        return Productos.cantidad < 50;
    }
    else {
        return false;
    }
}
