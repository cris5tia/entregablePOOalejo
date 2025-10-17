export interface pagoTarje{
    metodo:`tarjeta`;
    numTarje:string;
    cvv:string;
};
export interface pagoTransferen{
    metodo:`transferencia`;
    banco:string;
    numCuenta:string;
};
export interface pagoEfectivo{
    metodo:`efectivo`;
};
export type Pago=pagoTarje | pagoTransferen | pagoEfectivo;
/* metodo */
export function realizarPago(pago:Pago): boolean{
    if (pago.metodo === `tarjeta`) {
        return !!pago.numTarje && !! pago.cvv;
    }else if (pago.metodo === `transferencia`) {
        return !! pago.banco && !!pago.numCuenta;
    }else if (pago.metodo === `efectivo`) {
        return true;
    }else{
        return false;
    }
}