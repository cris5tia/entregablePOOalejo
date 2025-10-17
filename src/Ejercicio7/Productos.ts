export interface Productos{
    id:number;
    nombre:string;
    cantidad:number;
    categoria:`alimentos` | `tecnologia` | `papeleria`;
};
/* metodo */
export function bajo(Productos:Productos): boolean{
    if (Productos.categoria === `alimentos`) {
        return Productos.cantidad<20;
    }else if (Productos.categoria === `tecnologia`) {
        return Productos.cantidad<5;
    }else if (Productos.categoria === `papeleria`) {
        return Productos.cantidad<50;
    }else{
        return false;
    }
}
