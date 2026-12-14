import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import PlanEntrenamientoContext from "./planEntrenamientoContext.js";

const CLAVE_PLAN = "fitness-fm:plan-entrenamiento";

function leerPlanGuardado() {
    try {
        const contenido = window.localStorage.getItem(CLAVE_PLAN);

        if (!contenido) {
            return [];
        }

        const plan = JSON.parse(contenido);

        if (!Array.isArray(plan)) {
            return [];
        }

        return plan.filter(
            (elemento) =>
                elemento &&
                typeof elemento.id === "string" &&
                elemento.entrenamiento?.id === elemento.id &&
                typeof elemento.completado === "boolean",
        );
    } catch {
        // si el almacenamiento está vacío o contiene datos inválidos,
        // la aplicación comienza con un plan vacío
        return [];
    }
}

export function PlanEntrenamientoProvider({ children }) {
    const [plan, setPlan] = useState(leerPlanGuardado);

    useEffect(() => {
        try {
            window.localStorage.setItem(CLAVE_PLAN, JSON.stringify(plan));
        } catch {
            // el plan sigue funcionando durante la sesión aunque
            // el navegador no permita guardar en local storage
        }
    }, [plan]);

    const agregarEntrenamiento = useCallback((entrenamiento) => {
        if (!entrenamiento?.id) {
            return;
        }

        setPlan((actual) => {
            if (actual.some((elemento) => elemento.id === entrenamiento.id)) {
                return actual;
            }

            return [
                ...actual,
                {
                    id: entrenamiento.id,
                    entrenamiento: { ...entrenamiento },
                    completado: false,
                },
            ];
        });
    }, []);

    const quitarEntrenamiento = useCallback((id) => {
        setPlan((actual) =>
            actual.filter((elemento) => elemento.id !== id),
        );
    }, []);

    const alternarCompletado = useCallback((id) => {
        setPlan((actual) =>
            actual.map((elemento) =>
                elemento.id === id
                    ? { ...elemento, completado: !elemento.completado }
                    : elemento,
            ),
        );
    }, []);

    const cantidadCompletados = plan.filter(
        (elemento) => elemento.completado,
    ).length;

    const valor = useMemo(
        () => ({
            plan,
            cantidadCompletados,
            agregarEntrenamiento,
            quitarEntrenamiento,
            alternarCompletado,
        }),
        [
            plan,
            cantidadCompletados,
            agregarEntrenamiento,
            quitarEntrenamiento,
            alternarCompletado,
        ],
    );

    return (
        <PlanEntrenamientoContext.Provider value={valor}>
            {children}
        </PlanEntrenamientoContext.Provider>
    );
}