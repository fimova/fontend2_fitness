import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import EstadoError from "./EstadoError.jsx";

describe("EstadoError", () => {
    it("muestra el título y el mensaje dentro de una alerta", () => {
        render(
            <EstadoError
                titulo="No se pudieron cargar los datos"
                mensaje="Intenta nuevamente."
                onReintentar={() => { }}
            />,
        );

        expect(screen.getByRole("alert")).toHaveTextContent(
            "No se pudieron cargar los datos",
        );
        expect(screen.getByRole("alert")).toHaveTextContent(
            "Intenta nuevamente.",
        );
    });

    it("llama a onReintentar al pulsar el botón", async () => {
        const user = userEvent.setup();
        const onReintentar = vi.fn();

        render(
            <EstadoError
                titulo="Error"
                mensaje="Ocurrió un problema."
                onReintentar={onReintentar}
            />,
        );

        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(onReintentar).toHaveBeenCalledOnce();
    });

    it("no muestra el botón para desactivar si no recibe el callback", () => {
        render(
            <EstadoError
                titulo="Error"
                mensaje="Ocurrió un problema."
                onReintentar={() => { }}
            />,
        );

        expect(
            screen.queryByRole("button", {
                name: "Desactivar error simulado",
            }),
        ).not.toBeInTheDocument();
    });

    it("muestra y ejecuta la acción para desactivar cuando recibe el callback", async () => {
        const user = userEvent.setup();
        const onDesactivarError = vi.fn();

        render(
            <EstadoError
                titulo="Error"
                mensaje="Ocurrió un problema."
                onReintentar={() => { }}
                onDesactivarError={onDesactivarError}
            />,
        );

        await user.click(
            screen.getByRole("button", {
                name: "Desactivar error simulado",
            }),
        );

        expect(onDesactivarError).toHaveBeenCalledOnce();
    });
});