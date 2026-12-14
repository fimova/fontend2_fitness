import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ENTRENAMIENTOS } from "../mocks/datosEntrenamientos.js";
import { CODIGOS_ERROR } from "../constants/erroresApi.js";
import useEntrenamientos from "./useEntrenamientos.js";

describe("useEntrenamientos", () => {
    it("carga y devuelve los entrenamientos", async () => {
        const { result } = renderHook(() => useEntrenamientos());

        expect(result.current.cargando).toBe(true);

        await waitFor(() => {
            expect(result.current.cargando).toBe(false);
        });

        expect(result.current.entrenamientos).toEqual(ENTRENAMIENTOS);
        expect(result.current.error).toBeNull();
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
    ])("expone el error REST $codigo", async ({ codigo, mensaje }) => {
        const { result } = renderHook(() => useEntrenamientos(codigo));

        await waitFor(() => {
            expect(result.current.error?.message).toBe(mensaje);
        });

        expect(result.current.cargando).toBe(false);
        expect(result.current.entrenamientos).toEqual([]);
    });

    it("recupera los entrenamientos al reintentar un error transitorio", async () => {
        const { result } = renderHook(() =>
            useEntrenamientos(
                CODIGOS_ERROR.REST_TRANSITORIO,
                "hook-reintento-transitorio",
            ),
        );

        await waitFor(() => {
            expect(result.current.error?.message).toBe(
                "Error transitorio del servicio de entrenamientos.",
            );
        });

        act(() => {
            result.current.reintentar();
        });

        await waitFor(() => {
            expect(result.current.cargando).toBe(false);
            expect(result.current.entrenamientos).toEqual(ENTRENAMIENTOS);
        });

        expect(result.current.error).toBeNull();
    });
});