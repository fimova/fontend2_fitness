import { gql } from "@apollo/client";

// para convertir el bloque de texto en una operación que apollo puede ejecutar
export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
    query ObtenerDetalleEntrenamiento(
        $entrenamientoId: ID!
        $simularError: Boolean!
        $simularErrorTransitorio: Boolean!
    ) {
        detalleEntrenamiento(
            entrenamientoId: $entrenamientoId
            simularError: $simularError
            simularErrorTransitorio: $simularErrorTransitorio
        ) {
            entrenamientoId
            caloriasQuemadas
            ejercicios {
                nombre
                series
                repeticiones
                duracionMinutos
                descansoSegundos
            }
        }
    }
`;