import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ListaEjercicios from "./ListaEjercicios.jsx";

describe("ListaEjercicios", () => {
    it("muestra un mensaje cuando no hay ejercicios", () => {
        render(<ListaEjercicios ejercicios={[]} />);

        expect(
            screen.getByText(
                "Este entrenamiento todavía no tiene ejercicios registrados.",
            ),
        ).toBeInTheDocument();

        expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });

    it("muestra los datos de cada ejercicio", () => {
        render(
            <ListaEjercicios
                ejercicios={[
                    {
                        nombre: "Sentadillas",
                        series: 3,
                        repeticiones: 12,
                        duracionMinutos: 4,
                        descansoSegundos: 60,
                    },
                ]}
            />,
        );

        expect(screen.getByRole("list")).toBeInTheDocument();
        expect(screen.getByRole("listitem")).toHaveTextContent("Sentadillas");
        expect(screen.getByRole("listitem")).toHaveTextContent(
            "Series: 3 · Repeticiones: 12",
        );
        expect(screen.getByRole("listitem")).toHaveTextContent("Duración: 4 min");
        expect(screen.getByRole("listitem")).toHaveTextContent(
            "Descanso: 60 segundos",
        );
    });

    it("no muestra el descanso cuando es cero", () => {
        render(
            <ListaEjercicios
                ejercicios={[
                    {
                        nombre: "Calentamiento",
                        series: 1,
                        repeticiones: 1,
                        duracionMinutos: 8,
                        descansoSegundos: 0,
                    },
                ]}
            />,
        );

        expect(screen.getByRole("listitem")).toHaveTextContent("Calentamiento");
        expect(
            screen.queryByText(/Descanso:/),
        ).not.toBeInTheDocument();
    });
});