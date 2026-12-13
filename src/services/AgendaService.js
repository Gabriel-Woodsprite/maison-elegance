export class AgendaService {
	constructor(
		casaDeModas,
		horario = {
			dias: [1, 2, 3, 4, 5, 6],
			inicio: 10,
			fin: 18,
			duracionMin: 60,
		},
	) {}
	horariosDisponibles(fecha, divisionId) {
		/* TODO */
	}
	registrarCita(datos) {
		/* TODO: valida correo, campos, horario, duplicidad */
	}
	cancelarCita(citaId) {
		/* TODO: libera horario, conserva historial */
	}
	confirmarCita(citaId) {
		/* TODO: no confirmar vencidas */
	}
	marcarRealizada(citaId) {
		/* TODO: solo confirmada con inicio pasado */
	}
	citasDeCliente(clienteId) {
		/* TODO */
	}
}
