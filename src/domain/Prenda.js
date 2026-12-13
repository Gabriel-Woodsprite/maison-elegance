export class Prenda {
	#id;
	#codigo;
	#nombre;
	#imagenes;
	#categoria;
	#coleccionId;
	#material;
	#color;
	#silueta;
	#precioMXN;
	#activa;
	#descripcion;
	#complementosCompatibles; // array de IDs
	#atributosExtra; // objeto libre para subclases

	constructor({
		id,
		codigo,
		nombre,
		imagenes,
		categoria,
		coleccionId,
		material,
		color,
		silueta,
		precioMXN,
		activa = true,
		descripcion = "",
		complementosCompatibles = [],
		atributosExtra = {},
	}) {
		// TODO: validar campos obligatorios, precio > 0, IDs válidos.
	}

	get id() {
		return this.#id;
	}
	get codigo() {
		return this.#codigo;
	}
	get precioMXN() {
		return this.#precioMXN;
	}
	get activa() {
		return this.#activa;
	}

	actualizar(datos) {
		/* TODO: validar antes de mutar */
	}
	activar() {
		/* TODO */
	}
	desactivar() {
		/* TODO: no destruye cotizaciones históricas */
	}
	toJSON() {
		/* TODO: serialización explícita */
	}
	static fromJSON(obj) {
		/* TODO: fábrica */
	}
}
