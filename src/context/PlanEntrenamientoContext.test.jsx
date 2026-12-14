import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import usePlanEntrenamiento from "../hooks/usePlanEntrenamiento.js";
import { ENTRENAMIENTOS } from "../mocks/datosEntrenamientos.js";
import { PlanEntrenamientoProvider } from "./PlanEntrenamientoContext.jsx";

const CLAVE_PLAN = "fitness-fm:plan-entrenamiento";
const entrenamiento = ENTRENAMIENTOS[0];

function PanelPruebaPlan() {
    const {
        plan,
        cantidadCompletados,
        agregarEntrenamiento,
        quitarEntrenamiento,
        alternarCompletado,
    } = usePlanEntrenamiento();

    return (
        <div>
            <p data-testid="cantidad-plan">{plan.length}</p>
            <p data-testid="cantidad-completados">{cantidadCompletados}</p>

            <button
                type="button"
                onClick={() => agregarEntrenamiento(entrenamiento)}
            >
                Agregar entrenamiento
            </button>

            <button
                type="button"
                onClick={() => agregarEntrenamiento({ titulo: "Sin ID" })}
            >
                Agregar sin identificador
            </button>

            {plan.map((elemento) => (
                <div key={elemento.id}>
                    <p data-testid={`estado-${elemento.id}`}>
                        {elemento.completado ? "Completado" : "Pendiente"}
                    </p>

                    <button
                        type="button"
                        aria-label={`Alternar ${elemento.id}`}
                        onClick={() => alternarCompletado(elemento.id)}
                    >
                        Alternar estado
                    </button>

                    <button
                        type="button"
                        aria-label={`Quitar ${elemento.id}`}
                        onClick={() => quitarEntrenamiento(elemento.id)}
                    >
                        Quitar
                    </button>
                </div>
            ))}
        </div>
    );
}

function renderPlan() {
    return render(
        <PlanEntrenamientoProvider>
            <PanelPruebaPlan />
        </PlanEntrenamientoProvider>,
    );
}

beforeEach(() => {
    window.localStorage.clear();
});

describe("PlanEntrenamientoProvider", () => {
    it("inicia vacío cuando no hay un plan guardado", () => {
        renderPlan();

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("0");
        expect(screen.getByTestId("cantidad-completados")).toHaveTextContent("0");
    });

    it("agrega una sesión una sola vez y guarda el plan", async () => {
        const user = userEvent.setup();
        renderPlan();

        const botonAgregar = screen.getByRole("button", {
            name: "Agregar entrenamiento",
        });

        await user.click(botonAgregar);
        await user.click(botonAgregar);

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("1");

        await waitFor(() => {
            expect(
                JSON.parse(window.localStorage.getItem(CLAVE_PLAN)),
            ).toEqual([
                {
                    id: entrenamiento.id,
                    entrenamiento,
                    completado: false,
                },
            ]);
        });
    });

    it("ignora entrenamientos sin identificador", async () => {
        const user = userEvent.setup();
        renderPlan();

        await user.click(
            screen.getByRole("button", {
                name: "Agregar sin identificador",
            }),
        );

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("0");
    });

    it("permite completar, volver a dejar pendiente y quitar una sesión", async () => {
        const user = userEvent.setup();
        renderPlan();

        await user.click(
            screen.getByRole("button", { name: "Agregar entrenamiento" }),
        );

        await user.click(
            screen.getByRole("button", {
                name: `Alternar ${entrenamiento.id}`,
            }),
        );

        expect(screen.getByTestId(`estado-${entrenamiento.id}`)).toHaveTextContent(
            "Completado",
        );
        expect(screen.getByTestId("cantidad-completados")).toHaveTextContent("1");

        await waitFor(() => {
            const planGuardado = JSON.parse(
                window.localStorage.getItem(CLAVE_PLAN),
            );
            expect(planGuardado[0].completado).toBe(true);
        });

        await user.click(
            screen.getByRole("button", {
                name: `Alternar ${entrenamiento.id}`,
            }),
        );

        expect(screen.getByTestId(`estado-${entrenamiento.id}`)).toHaveTextContent(
            "Pendiente",
        );
        expect(screen.getByTestId("cantidad-completados")).toHaveTextContent("0");

        await user.click(
            screen.getByRole("button", {
                name: `Quitar ${entrenamiento.id}`,
            }),
        );

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("0");

        await waitFor(() => {
            expect(
                JSON.parse(window.localStorage.getItem(CLAVE_PLAN)),
            ).toEqual([]);
        });
    });

    it("recupera los elementos válidos y descarta los inválidos del almacenamiento", async () => {
        window.localStorage.setItem(
            CLAVE_PLAN,
            JSON.stringify([
                {
                    id: entrenamiento.id,
                    entrenamiento,
                    completado: true,
                },
                {
                    id: "id-incoherente",
                    entrenamiento: { id: "otro-id" },
                    completado: false,
                },
                {
                    id: "completado-no-booleano",
                    entrenamiento: { id: "completado-no-booleano" },
                    completado: "sí",
                },
                null,
            ]),
        );

        renderPlan();

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("1");
        expect(screen.getByTestId("cantidad-completados")).toHaveTextContent("1");

        await waitFor(() => {
            expect(
                JSON.parse(window.localStorage.getItem(CLAVE_PLAN)),
            ).toHaveLength(1);
        });
    });

    it("empieza con un plan vacío si el JSON guardado está mal formado", () => {
        window.localStorage.setItem(CLAVE_PLAN, "{ JSON inválido");

        renderPlan();

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("0");
    });

    it("empieza con un plan vacío si el valor guardado no es una lista", () => {
        window.localStorage.setItem(CLAVE_PLAN, JSON.stringify({ plan: [] }));

        renderPlan();

        expect(screen.getByTestId("cantidad-plan")).toHaveTextContent("0");
    });
});