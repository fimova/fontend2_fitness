import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EstadoCarga from "./EstadoCarga.jsx";

describe("EstadoCarga", () => {
    it("muestra el mensaje predeterminado y anuncia el estado de carga", () => {
        render(<EstadoCarga />);

        expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
        expect(screen.getByRole("status")).toHaveAttribute(
            "aria-live",
            "polite",
        );
    });

    it("muestra el mensaje personalizado", () => {
        render(<EstadoCarga mensaje="Cargando ejercicios..." />);

        expect(screen.getByRole("status")).toHaveTextContent(
            "Cargando ejercicios...",
        );
    });
});