import { EtapaConfeccion, EstadoEncargo } from "./enums.js";

export class Encargo {
	#id;
	#cotizacionId;
	#clienteId;
	#fechaCreacion;
	#fechaEstimada;
	#etapas;
	#estado;
	#historial;
	constructor(datos) {
		// TODO: máximo un encargo por cotización (M15).
		// Etapas coherentes: consulta, diseño, materiales, corte, confección, prueba, ajustes, entrega.
	}
	avanzarEtapa() {
		/* TODO: sin saltos ni retrocesos */
	}
	get progreso() {
		/* TODO: completadas / total * 100 */
	}
	get estado() {
		return this.#estado;
	}
	toJSON() {}
	static fromJSON(obj) {}
}
