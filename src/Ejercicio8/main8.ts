import { filtrarUsu, Usuario } from "./Usuario";
/* datos */
const Usuario:Usuario[]=[
    {nombre:`Cristian`,edad:35,rol:`admin`,activo:false},
    {nombre:`David`,edad:18,rol:`visitante`,activo:true},
    {nombre:`Gimbuel`,edad:27,rol:`editor`,activo:true},
    {nombre:`Cuevas`,edad:10,rol:`editor`,activo:true},
    {nombre:`Sanchez`,edad:40,rol:`admin`,activo:false},
];

/*mostarmos  */
const usuariosFiltra= filtrarUsu(Usuario);

console.log(usuariosFiltra);