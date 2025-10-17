"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enviarNoti = enviarNoti;
/* metodos */
function enviarNoti(Notificacion) {
    if (Notificacion.tipo === `email`) {
        console.log(`Este mensaje fue enviado por EMAIL, su asunto es`, Notificacion.asunto, ` y el mensaje es `, Notificacion.mensaje);
    }
    else if (Notificacion.tipo === `sms`) {
        console.log(`Este mensaje fu en viado por SMS, al numero `, Notificacion.numero, ` y su mensaje es `, Notificacion.mensaje);
    }
    else if (Notificacion.tipo === `psuh`) {
        console.log(`Este mensaje fue envviado por PUSH y fue en viado a `, Notificacion.titulo);
    }
}
