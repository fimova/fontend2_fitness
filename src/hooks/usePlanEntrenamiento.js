import { useContext } from "react";
import PlanEntrenamientoContext from "../context/planEntrenamientoContext.js";

export default function usePlanEntrenamiento() {
    const contexto = useContext(PlanEntrenamientoContext);

    if (!contexto) {
        throw new Error(
            "usePlanEntrenamiento debe usarse dentro de PlanEntrenamientoProvider.",
        );
    }

    return contexto;
}