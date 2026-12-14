import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { PlanEntrenamientoProvider } from "../context/PlanEntrenamientoContext.jsx";
import { ENTRENAMIENTOS } from "../mocks/datosEntrenamientos.js";
import MiPlan from "./MiPlan.jsx";

const CLAVE_PLAN = "fitness-fm:plan-entrenamiento";

function renderPagina() {
    return render(
        <MemoryRouter>
            <PlanEntrenamientoProvider>
                <MiPlan />
            </PlanEntrenamientoProvider>
        </MemoryRouter>,
    );
}

beforeEach(() => {
    window.localStorage.clear();
});

describe("página MiPlan", () => {
    it("muestra el estado vacío y el progreso en cero", () => {
        renderPagina();

        expect(
            screen.getByRole("heading", { name: "Mi plan de entrenamiento" }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("heading", { name: "Tu plan está vacío" }),
        ).toBeInTheDocument();

        expect(
            screen.getByText("0 de 0 entrenamientos completados"),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("progressbar", { name: "Progreso del plan" }),
        ).toHaveAttribute("aria-valuenow", "0");

        expect(
            screen.getByRole("link", { name: "Explorar entrenamientos" }),
        ).toHaveAttribute("href", "/");
    });

    it("muestra las sesiones guardadas y permite actualizar el progreso y quitarlas", async () => {
        const user = userEvent.setup();
        const [primero, segundo] = ENTRENAMIENTOS;

        window.localStorage.setItem(
            CLAVE_PLAN,
            JSON.stringify([
                {
                    id: primero.id,
                    entrenamiento: primero,
                    completado: true,
                },
                {
                    id: segundo.id,
                    entrenamiento: segundo,
                    completado: false,
                },
            ]),
        );

        renderPagina();

        expect(
            screen.getByRole("link", { name: primero.titulo }),
        ).toHaveAttribute("href", `/entrenamientos/${primero.id}`);

        expect(
            screen.getByRole("link", { name: segundo.titulo }),
        ).toHaveAttribute("href", `/entrenamientos/${segundo.id}`);

        expect(
            screen.getByText("1 de 2 entrenamientos completados"),
        ).toBeInTheDocument();

        const barraProgreso = screen.getByRole("progressbar", {
            name: "Progreso del plan",
        });

        expect(barraProgreso).toHaveAttribute("aria-valuenow", "50");

        const sesiones = screen.getAllByRole("listitem");
        const segundaSesion = within(sesiones[1]);

        await user.click(
            segundaSesion.getByRole("button", {
                name: "Marcar como completado",
            }),
        );

        expect(
            screen.getByText("2 de 2 entrenamientos completados"),
        ).toBeInTheDocument();
        expect(barraProgreso).toHaveAttribute("aria-valuenow", "100");

        await user.click(
            segundaSesion.getByRole("button", {
                name: "Marcar como pendiente",
            }),
        );

        expect(
            screen.getByText("1 de 2 entrenamientos completados"),
        ).toBeInTheDocument();
        expect(barraProgreso).toHaveAttribute("aria-valuenow", "50");

        await user.click(
            segundaSesion.getByRole("button", { name: "Quitar" }),
        );

        expect(screen.getAllByRole("listitem")).toHaveLength(1);
        expect(
            screen.getByText("1 de 1 entrenamientos completados"),
        ).toBeInTheDocument();

        const primeraSesion = within(screen.getByRole("listitem"));

        await user.click(
            primeraSesion.getByRole("button", { name: "Quitar" }),
        );

        expect(
            screen.getByRole("heading", { name: "Tu plan está vacío" }),
        ).toBeInTheDocument();
    });
});