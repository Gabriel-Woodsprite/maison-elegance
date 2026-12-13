export class PersistenciaService {
	constructor(storageKey = "maison-elegance-state", version = 1) {
		// TODO: guardar clave y versión; no leer storage aún.
	}

	// Antes era SeedLoader: carga semillas vía Fetch (T07)
	async cargarSemillas(urlBase) {
		// TODO: fetch de data/*.json, validar estructura, construir con fromJSON.
	}

	// Antes era Storage: persistencia versionada (T08)
	guardar(casaDeModas) {
		/* TODO: serializar con toJSON, versionar, manejar fallos */
	}
	cargar() {
		/* TODO: controlar JSON corrupto (T09) */
	}

	// Gestión de datos (M20)
	exportarJSON() {
		/* TODO */
	}
	importarJSON(texto) {
		/* TODO: validar antes de reemplazar; conservar estado previo si falla */
	}
	restablecerSemillas() {
		/* TODO: confirmación en UI */
	}
}
