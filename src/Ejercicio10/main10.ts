import { Pago, realizarPago } from "./Pago";
const pagos:Pago[]=[
    {metodo:`tarjeta`, numTarje:`83`, cvv: `123`},
    {metodo:`transferencia`, banco:`1090`, numCuenta:``},
    {metodo:`efectivo`},
    {metodo:`tarjeta`, numTarje:``, cvv:`999`},
];

pagos.forEach((pagos)=>{
    const valido = realizarPago(pagos);
    console.log(`El pago con metodo ${pagos.metodo} es ${valido ? `valido` : `invalido`}`);
});