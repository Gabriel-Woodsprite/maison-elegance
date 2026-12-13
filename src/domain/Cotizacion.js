export class Cotizacion {
	#id;
	#fecha;
	#clienteId;
	#configuracion; // copia independiente (M11)
	#desglose;
	#totalMXN;
	#estado;
	#encargoId;
	constructor(datos) {
		/* TODO: guardar copia profunda de configuración */
	}
	calcularTotal() {
		/* TODO: base + tejido + extras + confección */
	}
	reiniciar() {
		/* TODO: requiere confirmación en UI; aquí solo método */
	}
	duplicarComoBorrador() {
		/* TODO: nuevo ID, estado BORRADOR */
	}
	get totalMXN() {
		return this.#totalMXN;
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
