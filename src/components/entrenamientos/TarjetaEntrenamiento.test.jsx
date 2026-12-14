import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { ENTRENAMIENTOS } from "../../mocks/datosEntrenamientos.js";
import TarjetaEntrenamiento from "./TarjetaEntrenamiento.jsx";

const entrenamientoBase = ENTRENAMIENTOS[0];

function renderTarjeta(entrenamiento) {
    return render(
        <MemoryRouter>
            <TarjetaEntrenamiento entrenamiento={entrenamiento} />
        </MemoryRouter>,
    );
}

describe("TarjetaEntrenamiento", () => {
    it("muestra la información y enlaza al detalle correcto", () => {
        renderTarjeta(entrenamientoBase);

        expect(
            screen.getByRole("heading", {
                name: entrenamientoBase.titulo,
            }),
        ).toBeInTheDocument();

        expect(screen.getByText(entrenamientoBase.descripcion)).toBeInTheDocument();
        expect(
            screen.getByText(
                `Duración: ${entrenamientoBase.duracionMinutos} minutos`,
            ),
        ).toBeInTheDocument();
        expect(
            screen.getByText(`Nivel: ${entrenamientoBase.nivel}`),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", {
                name: `Ver detalles de ${entrenamientoBase.titulo}`,
            }),
        ).toHaveAttribute("href", `/entrenamientos/${entrenamientoBase.id}`);
    });

    it.each([
        ["Cardio", "bg-rose-100", "text-rose-800"],
        ["Fuerza", "bg-indigo-100", "text-indigo-800"],
        ["Movilidad", "bg-emerald-100", "text-emerald-800"],
    ])("aplica el estilo correspondiente a la categoría %s", (
        categoria,
        claseFondo,
        claseTexto,
    ) => {
        renderTarjeta({
            ...entrenamientoBase,
            categoria,
        });

        expect(screen.getByText(categoria)).toHaveClass(
            claseFondo,
            claseTexto,
        );
    });

    it("usa un estilo de respaldo para categorías desconocidas", () => {
        renderTarjeta({
            ...entrenamientoBase,
            categoria: "Otra categoría",
        });

        expect(screen.getByText("Otra categoría")).toHaveClass(
            "bg-slate-100",
            "text-slate-800",
        );
    });
});