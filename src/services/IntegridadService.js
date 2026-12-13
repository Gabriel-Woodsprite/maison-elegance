export class IntegridadService {
	constructor(casaDeModas) {}
	validarIdUnico(entidad, id) {
		/* TODO */
	}
	validarCodigoUnico(codigo) {
		/* TODO */
	}
	validarCorreoUnico(correo) {
		/* TODO: sin distinguir mayúsculas */
	}
	validarPrecio(precio) {
		/* TODO */
	}
	validarColeccionCompatible(coleccionId, divisionId) {
		/* TODO */
	}
	puedeEliminarColeccion(coleccionId) {
		/* TODO: no si tiene prendas activas */
	}
	puedeEliminarCliente(clienteId) {
		/* TODO: no si tiene historial */
	}
	puedeEliminarCotizacion(cotizacionId) {
		/* TODO: no si está referenciada */
	}
	desactivarPrenda(prendaId) {
		/* TODO: oculta del catálogo sin destruir cotizaciones */
	}
}
