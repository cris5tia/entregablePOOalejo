"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const union_1 = require("./union");
/* datos */
const email = {
    tipo: `email`, asunto: `Pago del SENA`, mensaje: `Enviar bitacora del otro mes`,
};
const sms = {
    numero: `+57 321-791-0974`, tipo: `sms`, mensaje: `Paga el plan de WOM`,
};
const psuh = {
    tipo: `psuh`, titulo: `Cristian Gimbuel`,
};
/* mostrar */
(0, union_1.enviarNoti)(email);
(0, union_1.enviarNoti)(sms);
(0, union_1.enviarNoti)(psuh);
