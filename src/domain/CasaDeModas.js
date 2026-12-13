export class CasaDeModas {
	#divisiones;
	#colecciones;
	#prendas;
	#clientes;
	#citas;
	#cotizaciones;
	#encargos;
	#tecnicas;
	#eventos;
	#articulos;
	#clienteActivoId;

	constructor() {
		// TODO: inicializar colecciones vacías (NO repoblar arreglos vacíos válidos, T08).
	}

	// Accesos de solo lectura
	get prendas() {
		return [...this.#prendas];
	}
	get colecciones() {
		return [...this.#colecciones];
	}
	get clientes() {
		return [...this.#clientes];
	}

	// Selección de cliente activo (M12, no es autenticación)
	seleccionarCliente(id) {
		/* TODO: persistir selección */
	}
	get clienteActivo() {
		/* TODO */
	}

	// Búsquedas/agregaciones delegadas a servicios
	buscarPrendas(criterios) {
		/* TODO → CatalogoService */
	}
	contarPorDivision() {
		/* TODO: destacados y conteos M03 */
	}

	// Serialización global versionada (T08)
	toJSON() {
		/* TODO: incluir version */
	}
	static fromJSON(obj) {
		/* TODO: reconstruir con fábricas */
	}
}
