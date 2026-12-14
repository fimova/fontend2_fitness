import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { ENTRENAMIENTOS } from "../mocks/datosEntrenamientos.js";
import Entrenamientos from "./Entrenamientos.jsx";

function renderPagina(ruta = "/") {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <Entrenamientos />
        </MemoryRouter>,
    );
}

describe("página de entrenamientos", () => {
    it("carga y muestra el catálogo", async () => {
        renderPagina();

        expect(
            await screen.findByRole("heading", {
                name: ENTRENAMIENTOS[0].titulo,
            }),
        ).toBeInTheDocument();

        for (const entrenamiento of ENTRENAMIENTOS) {
            expect(
                screen.getByRole("heading", {
                    name: entrenamiento.titulo,
                }),
            ).toBeInTheDocument();
        }
    });

    it("muestra el error REST transitorio y recupera el catálogo al reintentar", async () => {
        const user = userEvent.setup();
        renderPagina();

        await screen.findByRole("heading", {
            name: ENTRENAMIENTOS[0].titulo,
        });

        await user.click(
            screen.getByRole("button", {
                name: "Simular error REST transitorio",
            }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Error transitorio del servicio de entrenamientos.",
        );

        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(
            await screen.findByRole("heading", {
                name: ENTRENAMIENTOS[0].titulo,
            }),
        ).toBeInTheDocument();

        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("permite activar un error 404 y desactivarlo para volver a cargar el catálogo", async () => {
        const user = userEvent.setup();
        renderPagina();

        await screen.findByRole("heading", {
            name: ENTRENAMIENTOS[0].titulo,
        });

        await user.click(
            screen.getByRole("button", { name: "Simular REST 404" }),
        );

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "No se encontraron entrenamientos.",
        );

        await user.click(
            screen.getByRole("button", {
                name: "Desactivar error simulado",
            }),
        );

        expect(
            await screen.findByRole("heading", {
                name: ENTRENAMIENTOS[0].titulo,
            }),
        ).toBeInTheDocument();

        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
});