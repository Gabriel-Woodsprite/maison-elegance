export class Cliente {
	#id;
	#nombre;
	#correo;
	#telefono;
	#esFicticio;
	#activo;
	#favoritos; // Set de IDs de prenda (sin duplicados, M16)
	#fechaRegistro;
	constructor({ id, nombre, correo, telefono, esFicticio = true }) {
		// TODO: validar correo; el correo es único sin distinguir mayúsculas (M19).
	}
	agregarFavorito(prendaId) {
		/* TODO: sin duplicados */
	}
	quitarFavorito(prendaId) {
		/* TODO */
	}
	get favoritos() {
		return [...this.#favoritos];
	}
	toJSON() {
		/* TODO */
	}
	static fromJSON(obj) {
		/* TODO */
	}
}
