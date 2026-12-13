export class CatalogoService {
	constructor(casaDeModas) {}
	// M06: buscar por nombre/código, combinar ≥3 filtros, ordenar por precio o nombre
	buscar({
		texto,
		divisionId,
		coleccionId,
		color,
		silueta,
		precioMin,
		precioMax,
		orden,
	}) {
		/* TODO */
	}
	filtrar(criterios) {
		/* TODO */
	}
	ordenar(lista, criterio) {
		/* TODO */
	}
	obtenerFicha(prendaId) {
		/* TODO: incluye complementos compatibles y 2+ imágenes */
	}
	// T04: operación común que invoca describe() polimórfico
	describirPrendas(ids) {
		/* TODO */
	}
	// M03: destacados y conteos derivados
	destacados() {
		/* TODO */
	}
	conteosPorDivision() {
		/* TODO */
	}
}
