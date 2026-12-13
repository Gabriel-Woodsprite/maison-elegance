export class CotizacionService {
	constructor(casaDeModas, tarifario) {}
	crearDesdeCero(datos) {
		/* TODO */
	}
	crearDesdePrenda(prendaId, datos) {
		/* TODO: no recobrar incluidos */
	}
	calcularDesglose(configuracion) {
		/* TODO: regla M09/M10 */
	}
	guardar(cotizacion) {
		/* TODO: ID, fecha, copia independiente */
	}
	duplicarComoBorrador(cotizacionId) {
		/* TODO */
	}
	reiniciar(cotizacionId) {
		/* TODO: requiere confirmación en UI */
	}
	solicitarCita(cotizacionId, datosCita) {
		/* TODO: delega a AgendaService */
	}
}
