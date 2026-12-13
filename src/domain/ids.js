// Responsabilidad: generar y validar IDs estables.
export const ID_PREFIX = Object.freeze({
	PRENDA: "PRD",
	COLECCION: "COL",
	CLIENTE: "CLI",
	CITA: "CIT",
	COTIZACION: "COT",
	ENCARGO: "ENC",
	TECNICA: "TEC",
	EVENTO: "EVE",
	ARTICULO: "ART",
});

export function generarId(prefijo, secuencia) {
	/* TODO: PRD-001 */
}
export function esIdValido(id, prefijo) {
	/* TODO */
}
