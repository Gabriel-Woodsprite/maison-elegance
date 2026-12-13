import { EstadoCita } from "./enums.js";

export class Cita {
	#id;
	#clienteId;
	#servicio;
	#fecha;
	#hora;
	#divisionId;
	#referenciaDisenoId;
	#referenciaCotizacionId;
	#estado;
	#historial;
	constructor(datos) {
		// TODO: validar fecha futura, hora dentro de horario, correo del cliente.
		// Estado inicial: PENDIENTE.
	}
	confirmar() {
		/* TODO: solo si PENDIENTE y no vencida */
	}
	cancelar() {
		/* TODO: libera horario; conserva historial */
	}
	marcarRealizada() {
		/* TODO: solo CONFIRMADA y con inicio ya pasado */
	}
	get estado() {
		return this.#estado;
	}
	toJSON() {
		/* TODO */
	}
	static fromJSON(obj) {
		/* TODO */
	}
}
