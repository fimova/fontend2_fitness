import { ApolloProvider } from "@apollo/client/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { apolloClient } from "../graphql/client.js";
import useDetalleEntrenamiento from "./useDetalleEntrenamiento.js";

const ID_ENTRENAMIENTO = "fuerza-cuerpo-completo";

function Wrapper({ children }) {
    return (
        <ApolloProvider client={apolloClient}>
            {children}
        </ApolloProvider>
    );
}

beforeEach(async () => {
    // evita que el resultado GraphQL de una prueba afecte a la siguiente
    await apolloClient.clearStore();
});

describe("useDetalleEntrenamiento", () => {
    it("carga el detalle y los ejercicios", async () => {
        const { result } = renderHook(
            () => useDetalleEntrenamiento(ID_ENTRENAMIENTO),
            { wrapper: Wrapper },
        );

        await waitFor(() => {
            expect(result.current.detalle?.entrenamientoId).toBe(
                ID_ENTRENAMIENTO,
            );
        });

        expect(result.current.cargando).toBe(false);
        expect(result.current.detalle.caloriasQuemadas).toBe(280);
        expect(result.current.detalle.ejercicios).toHaveLength(3);
        expect(result.current.error).toBeFalsy();
    });

    it("no consulta cuando no recibe un ID", () => {
        const { result } = renderHook(
            () => useDetalleEntrenamiento(null),
            { wrapper: Wrapper },
        );

        expect(result.current.cargando).toBe(false);
        expect(result.current.detalle).toBeNull();
    });

    it("expone el error GraphQL simulado", async () => {
        const { result } = renderHook(
            () =>
                useDetalleEntrenamiento(ID_ENTRENAMIENTO, {
                    simularError: true,
                }),
            { wrapper: Wrapper },
        );

        await waitFor(() => {
            expect(result.current.error?.message).toContain(
                "No se pudo cargar el detalle del entrenamiento.",
            );
        });

        expect(result.current.cargando).toBe(false);
    });

    it("recupera el detalle al reintentar un error transitorio", async () => {
        const { result } = renderHook(
            () =>
                useDetalleEntrenamiento(ID_ENTRENAMIENTO, {
                    simularErrorTransitorio: true,
                }),
            { wrapper: Wrapper },
        );

        await waitFor(() => {
            expect(result.current.error?.message).toContain(
                "Fallo transitorio al cargar el entrenamiento.",
            );
        });

        act(() => {
            result.current.reintentar();
        });

        await waitFor(() => {
            expect(result.current.detalle?.entrenamientoId).toBe(
                ID_ENTRENAMIENTO,
            );
        });

        expect(result.current.error).toBeFalsy();
    });

    it("expone un error si el entrenamiento no tiene detalle", async () => {
        const { result } = renderHook(
            () => useDetalleEntrenamiento("entrenamiento-inexistente"),
            { wrapper: Wrapper },
        );

        await waitFor(() => {
            expect(result.current.error?.message).toContain(
                'No existe el entrenamiento "entrenamiento-inexistente".',
            );
        });
    });
});