import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { ENTRENAMIENTOS } from "../../mocks/datosEntrenamientos.js";
import ListaEntrenamientos from "./ListaEntrenamientos.jsx";

function renderLista(props) {
    return render(
        <MemoryRouter>
            <ListaEntrenamientos {...props} />
        </MemoryRouter>,
    );
}

describe("ListaEntrenamientos", () => {
    it("muestra el estado de carga", () => {
        renderLista({
            entrenamientos: [],
            cargando: true,
            error: null,
        });

        expect(screen.getByRole("status")).toHaveTextContent(
            "Cargando entrenamientos...",
        );
    });

    it("muestra el error y permite reintentar o desactivar la simulación", async () => {
        const user = userEvent.setup();
        const onReintentar = vi.fn();
        const onDesactivarError = vi.fn();

        renderLista({
            entrenamientos: [],
            cargando: false,
            error: new Error("Servicio no disponible."),
            onReintentar,
            onDesactivarError,
        });

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Servicio no disponible.",
        );

        await user.click(screen.getByRole("button", { name: "Reintentar" }));
        await user.click(
            screen.getByRole("button", {
                name: "Desactivar error simulado",
            }),
        );

        expect(onReintentar).toHaveBeenCalledOnce();
        expect(onDesactivarError).toHaveBeenCalledOnce();
    });

    it("muestra un mensaje cuando no hay entrenamientos", () => {
        renderLista({
            entrenamientos: [],
            cargando: false,
            error: null,
        });

        expect(
            screen.getByText("No hay entrenamientos disponibles por ahora."),
        ).toBeInTheDocument();
        expect(
            screen.queryByTestId("lista-entrenamientos"),
        ).not.toBeInTheDocument();
    });

    it("muestra una tarjeta para cada entrenamiento", () => {
        renderLista({
            entrenamientos: ENTRENAMIENTOS,
            cargando: false,
            error: null,
        });

        for (const entrenamiento of ENTRENAMIENTOS) {
            expect(
                screen.getByRole("heading", {
                    name: entrenamiento.titulo,
                }),
            ).toBeInTheDocument();

            expect(
                screen.getByRole("link", {
                    name: `Ver detalles de ${entrenamiento.titulo}`,
                }),
            ).toHaveAttribute(
                "href",
                `/entrenamientos/${entrenamiento.id}`,
            );
        }
    });
});