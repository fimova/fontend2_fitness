import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
    DETALLES_ENTRENAMIENTO,
    ENTRENAMIENTOS,
} from "../../mocks/datosEntrenamientos.js";
import DetalleEntrenamiento from "./DetalleEntrenamiento.jsx";

const entrenamiento = ENTRENAMIENTOS[0];
const detalle = DETALLES_ENTRENAMIENTO[entrenamiento.id];

describe("DetalleEntrenamiento", () => {
    it("muestra los datos del entrenamiento, las calorías y sus ejercicios", () => {
        render(
            <DetalleEntrenamiento
                entrenamiento={entrenamiento}
                detalle={detalle}
                enPlan={false}
                onAlternarPlan={() => { }}
            />,
        );

        expect(
            screen.getByRole("heading", { name: entrenamiento.titulo }),
        ).toBeInTheDocument();
        expect(screen.getByText(entrenamiento.categoria)).toBeInTheDocument();
        expect(
            screen.getByText(`${entrenamiento.duracionMinutos} minutos`),
        ).toBeInTheDocument();
        expect(
            screen.getByText(`Nivel: ${entrenamiento.nivel}`),
        ).toBeInTheDocument();
        expect(
            screen.getByText(`${detalle.caloriasQuemadas} calorías estimadas`),
        ).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { name: "Ejercicios de esta sesión" }),
        ).toBeInTheDocument();
        expect(
            screen.getByText(detalle.ejercicios[0].nombre),
        ).toBeInTheDocument();
    });

    it("ofrece agregar el entrenamiento cuando todavía no está en el plan", async () => {
        const user = userEvent.setup();
        const onAlternarPlan = vi.fn();

        render(
            <DetalleEntrenamiento
                entrenamiento={entrenamiento}
                detalle={detalle}
                enPlan={false}
                onAlternarPlan={onAlternarPlan}
            />,
        );

        const boton = screen.getByRole("button", {
            name: "Agregar a mi plan",
        });

        expect(boton).toHaveAttribute("aria-pressed", "false");
        expect(
            screen.getByText(
                "Puedes agregar esta sesión a tu plan de entrenamiento.",
            ),
        ).toBeInTheDocument();

        await user.click(boton);

        expect(onAlternarPlan).toHaveBeenCalledOnce();
    });

    it("ofrece quitar el entrenamiento cuando ya está en el plan", async () => {
        const user = userEvent.setup();
        const onAlternarPlan = vi.fn();

        render(
            <DetalleEntrenamiento
                entrenamiento={entrenamiento}
                detalle={detalle}
                enPlan
                onAlternarPlan={onAlternarPlan}
            />,
        );

        const boton = screen.getByRole("button", {
            name: "Quitar del plan",
        });

        expect(boton).toHaveAttribute("aria-pressed", "true");
        expect(
            screen.getByText("Este entrenamiento está en tu plan."),
        ).toBeInTheDocument();

        await user.click(boton);

        expect(onAlternarPlan).toHaveBeenCalledOnce();
    });
});