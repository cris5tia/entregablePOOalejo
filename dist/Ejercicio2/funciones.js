"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agrupar = agrupar;
function agrupar(transacciones) {
    const totales = { ingreso: 0, egreso: 0 };
    transacciones.forEach(gim => {
        if (gim.tipo === "ingreso")
            totales.ingreso += gim.monto;
        else if (gim.tipo === "egreso")
            totales.egreso += gim.monto;
    });
    return { totales };
}
