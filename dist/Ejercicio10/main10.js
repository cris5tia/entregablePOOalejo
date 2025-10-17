"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Pago_1 = require("./Pago");
const pagos = [
    { metodo: `tarjeta`, numTarje: `83`, cvv: `123` },
    { metodo: `transferencia`, banco: `1090`, numCuenta: `` },
    { metodo: `efectivo` },
    { metodo: `tarjeta`, numTarje: ``, cvv: `999` },
];
pagos.forEach((pagos) => {
    const valido = (0, Pago_1.realizarPago)(pagos);
    console.log(`El pago con metodo ${pagos.metodo} es ${valido ? `valido` : `invalido`}`);
});
