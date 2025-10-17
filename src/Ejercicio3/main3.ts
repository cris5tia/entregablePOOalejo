import { NotificacionEmail } from "./NotificacionEmail";
import { NotificacionSms } from "./NotificacionSms";
import { NotificacionPsuh } from "./NotificacionPush";
import { enviarNoti } from "./union";
/* datos */
const email: NotificacionEmail ={
    tipo:`email`, asunto:`Pago del SENA`, mensaje:`Enviar bitacora del otro mes`,
};
const sms: NotificacionSms={
    numero: `+57 321-791-0974`, tipo:`sms`, mensaje:`Paga el plan de WOM`,
};
const psuh: NotificacionPsuh={
    tipo:`psuh`,titulo:`Cristian Gimbuel`,
};
/* mostrar */
enviarNoti(email);
enviarNoti(sms);
enviarNoti(psuh);