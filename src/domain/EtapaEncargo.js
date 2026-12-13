import { EtapaConfeccion, EstadoEncargo } from "./enums.js";

export class EtapaEncargo {
	#nombre;
	#completada;
	#fechaCompletada;
	#nota;
	constructor({
		nombre,
		completada = false,
		fechaCompletada = null,
		nota = "",
	}) {}
	completar(fecha) {
		/* TODO */
	}
	toJSON() {}
	static fromJSON(obj) {}
}
