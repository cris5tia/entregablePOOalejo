import { Transaccion } from "./transaccion";

export function agrupar(transacciones: Transaccion[]) {
  const totales = { ingreso: 0, egreso: 0 };

  transacciones.forEach(gim => {
    if (gim.tipo === "ingreso") totales.ingreso += gim.monto;
    else if (gim.tipo === "egreso") totales.egreso += gim.monto;
  });
  return {totales};
}
