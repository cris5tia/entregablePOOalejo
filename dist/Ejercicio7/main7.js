"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Productos_1 = require("./Productos");
/* datos */
console.log(`IMPORFACION IMPORTANTE SEÑOR ALEJANDRO: si en el`);
const Productos = [
    { id: 1, nombre: `lechuga`, cantidad: 100, categoria: `alimentos` },
    { id: 2, nombre: `celular`, cantidad: 100, categoria: `tecnologia` },
    { id: 3, nombre: `portatil`, cantidad: 4, categoria: `tecnologia` },
    { id: 4, nombre: `cuaderno`, cantidad: 100, categoria: `papeleria` },
    { id: 5, nombre: `lapicero`, cantidad: 49, categoria: `papeleria` },
    { id: 6, nombre: `arroz`, cantidad: 19, categoria: `alimentos` },
];
for (const gim of Productos) {
    console.log(`El producto ${gim.nombre} (${gim.categoria}), su stock esta bajo ? ${(0, Productos_1.bajo)(gim)}`);
}
