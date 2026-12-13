export const Division = Object.freeze({
	GALA: "gala",
	NOVIA: "novia",
	XV: "xv",
});

export const EstadoCita = Object.freeze({
	PENDIENTE: "pendiente",
	CONFIRMADA: "confirmada",
	CANCELADA: "cancelada",
	REALIZADA: "realizada",
});

export const EstadoCotizacion = Object.freeze({
	BORRADOR: "borrador",
	GUARDADA: "guardada",
	REFERENCIADA: "referenciada", // ya tiene encargo
});

export const EstadoEncargo = Object.freeze({
	REGISTRADO: "registrado",
	EN_PROCESO: "en_proceso",
	ENTREGADO: "entregado",
});

// Etapas de confección (progreso = completadas / total * 100)
export const EtapaConfeccion = Object.freeze({
	CONSULTA: "consulta",
	DISENO: "diseno",
	SELECCION_MATERIALES: "seleccion_materiales",
	CORTE: "corte",
	CONFECCION: "confeccion",
	PRUEBA: "prueba",
	AJUSTES: "ajustes",
	ENTREGA: "entrega",
});
