import { Prenda } from "./Prenda.js";

export class PrendaNovia extends Prenda {
	#largoVelo;
	#tipoEscote;
	#incluyeVelo;
	#tiempoConfeccionDias;
	constructor(datos) {
		super(datos);
		// TODO: validar atributos específicos de novia.
	}
	get largoVelo() {
		return this.#largoVelo;
	}
	// sobrescritura polimórfica: describe() distinto por subclase
	describe() {
		/* TODO */
	}
}
