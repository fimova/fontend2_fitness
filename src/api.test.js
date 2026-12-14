import { describe, expect, it } from "vitest";
import {
    limpiarCacheEntrenamientos,
    obtenerEntrenamientos,
    obtenerEntrenamientosEnCache,
} from "./api.js";
import { CODIGOS_ERROR } from "./constants/erroresApi.js";
import { ENTRENAMIENTOS } from "./mocks/datosEntrenamientos.js";

describe("API de entrenamientos", () => {
    it("obtiene los entrenamientos, los guarda en caché y permite limpiar caché", async () => {
        expect(obtenerEntrenamientosEnCache()).toBeNull();

        const resultado = await obtenerEntrenamientos();

        expect(resultado).toEqual(ENTRENAMIENTOS);
        expect(obtenerEntrenamientosEnCache()).toBe(resultado);

        // la segunda llamada devuelve el resultado almacenado
        expect(await obtenerEntrenamientos()).toBe(resultado);

        limpiarCacheEntrenamientos();
        expect(obtenerEntrenamientosEnCache()).toBeNull();
    });

    it.each([
        {
            codigo: CODIGOS_ERROR.REST_NO_ENCONTRADO,
            mensaje: "No se encontraron entrenamientos.",
        },
        {
            codigo: CODIGOS_ERROR.REST_SERVIDOR,
            mensaje: "El servicio de entrenamientos no está disponible.",
        },
    ])("convierte el error REST $codigo en un error legible", async ({ codigo, mensaje }) => {
        await expect(
            obtenerEntrenamientos({ error: codigo }),
        ).rejects.toThrow(mensaje);
    });

    it("recupera los entrenamientos al repetir una solicitud transitoria con el mismo identificador", async () => {
        const solicitud = {
            error: CODIGOS_ERROR.REST_TRANSITORIO,
            errorId: "prueba-transitoria-1",
        };

        await expect(
            obtenerEntrenamientos(solicitud),
        ).rejects.toThrow("Error transitorio del servicio de entrenamientos.");

        const resultado = await obtenerEntrenamientos(solicitud);

        expect(resultado).toEqual(ENTRENAMIENTOS);
        expect(obtenerEntrenamientosEnCache()).toBe(resultado);
    });

    it("no deja que caché oculte un error simulado", async () => {
        await obtenerEntrenamientos();

        await expect(
            obtenerEntrenamientos({
                error: CODIGOS_ERROR.REST_SERVIDOR,
            }),
        ).rejects.toThrow("El servicio de entrenamientos no está disponible.");
    });
});