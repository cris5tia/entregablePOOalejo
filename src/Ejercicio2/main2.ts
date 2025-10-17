import { Transaccion } from "./transaccion";
import { agrupar } from "./funciones";

const funcion: Transaccion[] = [
  { monto: 10, tipo: "ingreso", categoria: `sostenimiento regular` },
  { monto: 1, tipo: "egreso", categoria: `cuota del celular` },
  { monto: 10, tipo: "ingreso", categoria: "carboneria B.Santander" },
  { monto: 3, tipo: "egreso", categoria: "Motilada" }
];

const resultado = agrupar(funcion);
console.log(resultado);