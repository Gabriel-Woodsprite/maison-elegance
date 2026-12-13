export class ConfiguracionPrenda {
	#tipo;
	#siluetaId;
	#tejidoId;
	#colorId;
	#detallesIds;
	#confeccionId;
	#medidas;
	#prendaBaseId; // null si es desde cero
	constructor(datos) {
		/* TODO: validar compatibilidades */
	}
	conTejido(tejidoId) {
		/* TODO: retirar extras incompatibles con aviso */
	}
	conDetalle(detalleId) {
		/* TODO */
	}
	sinDetalle(detalleId) {
		/* TODO: no aplicar descuentos por quitar incluidos */
	}
	esValida() {
		/* TODO */
	}
	toJSON() {
		/* TODO */
	}
	static fromJSON(obj) {
		/* TODO */
	}
}
