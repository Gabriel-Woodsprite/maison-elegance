export class Evento {
	#id;
	#titulo;
	#fecha;
	#lugar;
	#descripcion;
	#esPasado; // derivado de fecha al preparar datos
	constructor(datos) {
		// TODO: validar que existan 2 pasados y 2 futuros al sembrar (M08).
	}
	get esPasado() {
		/* TODO: comparar con fecha de referencia */
	}
}
