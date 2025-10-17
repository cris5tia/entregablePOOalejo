"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.realizarPago = realizarPago;
;
;
;
/* metodo */
function realizarPago(pago) {
    if (pago.metodo === `tarjeta`) {
        return !!pago.numTarje && !!pago.cvv;
    }
    else if (pago.metodo === `transferencia`) {
        return !!pago.banco && !!pago.numCuenta;
    }
    else if (pago.metodo === `efectivo`) {
        return true;
    }
    else {
        return false;
    }
}
