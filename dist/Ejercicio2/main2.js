"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const funciones_1 = require("./funciones");
const funcion = [
    { monto: 10, tipo: "ingreso", categoria: `sostenimiento regular` },
    { monto: 1, tipo: "egreso", categoria: `cuota del celular` },
    { monto: 10, tipo: "ingreso", categoria: "carboneria B.Santander" },
    { monto: 3, tipo: "egreso", categoria: "Motilada" }
];
const resultado = (0, funciones_1.agrupar)(funcion);
console.log(resultado);
