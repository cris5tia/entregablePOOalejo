export interface Usuario{
    nombre:string;
    edad:number;
    rol:`admin`|`editor`|`visitante`;
    activo: boolean;
}
/* metodo */
export function filtrarUsu(Usuario:Usuario[]):Usuario[]{
    return Usuario.filter(Usuario => Usuario.edad >= 18 && Usuario.activo === true && Usuario.rol !== `visitante`);
}