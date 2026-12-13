export class Coleccion {
	#id;
	#nombre;
	#divisionId;
	#temporada;
	#descripcion;
	#imagen;
	#activa;
	constructor({
		id,
		nombre,
		divisionId,
		temporada,
		descripcion,
		imagen,
		activa = true,
	}) {
		// TODO: divisionId debe existir y ser compatible.
	}
	get activa() {
		return this.#activa;
	}
	// Regla M19: no desactivar si tiene prendas activas → se valida en IntegridadService.
}
