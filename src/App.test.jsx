import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { PlanEntrenamientoProvider } from "./context/PlanEntrenamientoContext.jsx";
import App from "./App.jsx";

function renderApp(ruta) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <PlanEntrenamientoProvider>
                <App />
            </PlanEntrenamientoProvider>
        </MemoryRouter>,
    );
}

describe("App", () => {
    it("muestra el catálogo en la ruta principal y conserva la navegación", () => {
        renderApp("/");

        expect(
            screen.getByRole("heading", {
                name: "Construye la rutina que tú necesitas",
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("navigation", {
                name: "Navegación principal",
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: /Mi plan/ }),
        ).toHaveAttribute("href", "/mi-plan");

        expect(screen.getByRole("contentinfo")).toHaveTextContent(
            "El progreso se construye entrenamiento a entrenamiento.",
        );
    });

    it("muestra la página 404 para una ruta desconocida", () => {
        renderApp("/ruta-que-no-existe");

        expect(
            screen.getByRole("heading", {
                name: "No encontramos esta página",
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", {
                name: "Volver a los entrenamientos",
            }),
        ).toHaveAttribute("href", "/");
    });
});