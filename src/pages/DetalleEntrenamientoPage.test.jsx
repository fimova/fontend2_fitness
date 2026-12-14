import { ApolloProvider } from "@apollo/client/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { PlanEntrenamientoProvider } from "../context/PlanEntrenamientoContext.jsx";
import { apolloClient } from "../graphql/client.js";
import DetalleEntrenamientoPage from "./DetalleEntrenamientoPage.jsx";

const ID_ENTRENAMIENTO = "fuerza-cuerpo-completo";
const TITULO_ENTRENAMIENTO = "Fuerza de cuerpo completo";
const RUTA_DETALLE = `/entrenamientos/${ID_ENTRENAMIENTO}`;

function renderDetalle(ruta = RUTA_DETALLE) {
    return render(
        <ApolloProvider client={apolloClient}>
            <MemoryRouter initialEntries={[ruta]}>
                <PlanEntrenamientoProvider>
                    <Routes>
                        <Route
                            path="/entrenamientos/:id"
                            element={<DetalleEntrenamientoPage />}
                        />
                    </Routes>
                </PlanEntrenamientoProvider>
            </MemoryRouter>
        </ApolloProvider>,
    );
}

function encontrarTituloDetalle() {
    return screen.findByRole("heading", {
        name: TITULO_ENTRENAMIENTO,
    });
}

beforeEach(async () => {
    // evita que caché graphQL de una prueba afecte a otra
    await apolloClient.clearStore();
});

describe("página de detalle del entrenamiento", () => {
    it("carga la información REST y GraphQL, y permite agregar la sesión al plan", async () => {
        const user = userEvent.setup();
        renderDetalle();

        expect(await encontrarTituloDetalle()).toBeInTheDocument();
        expect(screen.getByText("280 calorías estimadas")).toBeInTheDocument();
        expect(screen.getByText("Sentadillas")).toBeInTheDocument();

        await user.click(
            screen.getByRole("button", { name: "Agregar a mi plan" }),
        );

        expect(
            screen.getByRole("button", { name: "Quitar del plan" }),
        ).toHaveAttribute("aria-pressed", "true");
    });

    it("muestra un mensaje si el entrenamiento no existe", async () => {
        renderDetalle("/entrenamientos/no-existe");

        expect(
            await screen.findByRole("heading", {
                name: "Entrenamiento no encontrado",
            }),
        ).toBeInTheDocument();
    });

    it("muestra un error REST y permite desactivarlo", async () => {
        const user = userEvent.setup();
        renderDetalle(`${RUTA_DETALLE}?error=404`);

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "No se encontraron entrenamientos.",
        );

        await user.click(
            screen.getByRole("button", {
                name: "Desactivar error simulado",
            }),
        );

        expect(await encontrarTituloDetalle()).toBeInTheDocument();
    });

    it("recupera la información al reintentar un error REST transitorio", async () => {
        const user = userEvent.setup();
        renderDetalle();

        await encontrarTituloDetalle();

        await user.click(
            screen.getByRole("button", {
                name: "Simular error REST transitorio",
            }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Error transitorio del servicio de entrenamientos.",
        );

        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await encontrarTituloDetalle()).toBeInTheDocument();
    });

    it("muestra el error GraphQL y permite desactivar la simulación", async () => {
        const user = userEvent.setup();
        renderDetalle();

        await encontrarTituloDetalle();

        await user.click(
            screen.getByRole("button", { name: "Simular error GraphQL" }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "No se pudo cargar el detalle del entrenamiento.",
        );

        await user.click(
            screen.getByRole("button", {
                name: "Desactivar simulación",
            }),
        );

        expect(await encontrarTituloDetalle()).toBeInTheDocument();
    });

    it("recupera el detalle al reintentar un error GraphQL transitorio", async () => {
        const user = userEvent.setup();
        renderDetalle();

        await encontrarTituloDetalle();

        await user.click(
            screen.getByRole("button", {
                name: "Simular error GraphQL transitorio",
            }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Fallo transitorio al cargar el entrenamiento.",
        );

        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await encontrarTituloDetalle()).toBeInTheDocument();
    });
});