import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CODIGOS_ERROR } from "../../constants/erroresApi.js";
import ControlesErrorAPI from "./ControlesErrorAPI.jsx";

describe("ControlesErrorAPI", () => {
    it("muestra las opciones REST y activa el error seleccionado", () => {
        const onActivarError = vi.fn();

        render(
            <ControlesErrorAPI
                servicio="rest"
                errorActivo={CODIGOS_ERROR.REST_TRANSITORIO}
                onActivarError={onActivarError}
            />,
        );

        expect(
            screen.getByRole("region", {
                name: "Controles de prueba · API REST",
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: "Simular error REST transitorio",
            }),
        ).toHaveAttribute("aria-pressed", "true");

        expect(
            screen.getByRole("button", { name: "Simular REST 404" }),
        ).toHaveAttribute("aria-pressed", "false");
    });

    it("envía el código REST elegido al callback", async () => {
        const user = userEvent.setup();
        const onActivarError = vi.fn();

        render(
            <ControlesErrorAPI
                servicio="rest"
                onActivarError={onActivarError}
            />,
        );

        await user.click(
            screen.getByRole("button", {
                name: "Simular error REST 500",
            }),
        );

        expect(onActivarError).toHaveBeenCalledWith(
            CODIGOS_ERROR.REST_SERVIDOR,
        );
    });

    it("muestra las opciones GraphQL y envía el error elegido", async () => {
        const user = userEvent.setup();
        const onActivarError = vi.fn();

        render(
            <ControlesErrorAPI
                servicio="graphql"
                onActivarError={onActivarError}
            />,
        );

        await user.click(
            screen.getByRole("button", {
                name: "Simular error GraphQL transitorio",
            }),
        );

        expect(onActivarError).toHaveBeenCalledWith(
            CODIGOS_ERROR.GRAPHQL_TRANSITORIO,
        );
    });

    it("muestra y ejecuta la opción para desactivar un error activo", async () => {
        const user = userEvent.setup();
        const onDesactivarError = vi.fn();

        render(
            <ControlesErrorAPI
                servicio="graphql"
                errorActivo={CODIGOS_ERROR.GRAPHQL}
                onActivarError={() => { }}
                onDesactivarError={onDesactivarError}
            />,
        );

        await user.click(
            screen.getByRole("button", {
                name: "Desactivar simulación",
            }),
        );

        expect(onDesactivarError).toHaveBeenCalledOnce();
    });

    it("no muestra nada para un servicio desconocido", () => {
        const { container } = render(
            <ControlesErrorAPI servicio="desconocido" />,
        );

        expect(container.firstChild).toBeNull();
    });
});