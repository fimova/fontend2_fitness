// capa que hace la petición REST

const RUTA_ENTRENAMIENTOS =
    `${import.meta.env.BASE_URL}api/entrenamientos`; // construye la ruta de la API con BASE_URL

function convertirARutaAbsoluta(ruta) { // convierte esa ruta en una URL completa
    const origen = globalThis.location?.origin ?? "http://localhost";
    return new URL(ruta, origen).href;
}

let entrenamientosEnCache = null;

export function obtenerEntrenamientosEnCache() {
    return entrenamientosEnCache;
}

export function limpiarCacheEntrenamientos() {
    entrenamientosEnCache = null;
}

async function solicitarJSON(ruta, signal) {
    try {
        const respuesta = await fetch(convertirARutaAbsoluta(ruta), {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            signal,
        });

        const datos = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            const mensajesPorEstado = {
                404: "No se encontraron entrenamientos.",
                500: "El servicio de entrenamientos no está disponible.",
            };

            throw new Error(
                datos?.mensaje
                || mensajesPorEstado[respuesta.status]
                || `Error HTTP ${respuesta.status}.`,
            );
        }

        return datos;
    } catch (error) {
        if (error?.name === "AbortError") {
            throw error;
        }

        if (error instanceof TypeError) {
            throw new Error(
                "No fue posible conectarse al servicio de entrenamientos. Reintenta más tarde.",
                { cause: error },
            );
        }

        throw error;
    }
}

export async function obtenerEntrenamientos({
    signal,
    error = "",
    errorId = "",
} = {}) {
    // las simulaciones de error no deben quedar ocultas por la caché
    if (!error && entrenamientosEnCache) {
        return entrenamientosEnCache;
    }

    const parametros = new URLSearchParams();

    if (error) {
        parametros.set("error", error);
    }

    if (errorId) {
        parametros.set("errorId", errorId);
    }

    const consulta = parametros.toString();
    const ruta = consulta
        ? `${RUTA_ENTRENAMIENTOS}?${consulta}`
        : RUTA_ENTRENAMIENTOS;

    const datos = await solicitarJSON(ruta, signal);

    entrenamientosEnCache = datos;
    return datos;
}