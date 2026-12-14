import { useQuery } from "@apollo/client/react"; // usa Apollo para consultar el detalle
import { OBTENER_DETALLE_ENTRENAMIENTO } from "../graphql/operaciones.js";

export default function useDetalleEntrenamiento(
    entrenamientoId,
    {
        habilitado = true,
        simularError = false,
        simularErrorTransitorio = false,
    } = {},
) {
    const { data, loading, error, refetch } = useQuery( // ejecuta la operación graphQL con esas variables y MSW puede leerlas en su handler
        OBTENER_DETALLE_ENTRENAMIENTO,
        {
            variables: {
                entrenamientoId: entrenamientoId ?? "",
                simularError,
                simularErrorTransitorio,
            },
            skip: !habilitado || !entrenamientoId, // evita consultar cuando todavía no se encontró el entrenamiento o no hay un id válido
            fetchPolicy: "cache-first", // le indica a Apollo que use primero los datos de su caché
            notifyOnNetworkStatusChange: true,
        },
    );

    // si cambia la ruta, nomuestra por error el detalle del ID anterior
    const detalleRecibido = data?.detalleEntrenamiento;
    const detalle =
        detalleRecibido?.entrenamientoId === entrenamientoId
            ? detalleRecibido
            : null;

    function reintentar() {
        // apollo actualiza 'error'al completar el reintento
        // aquí se maneja la promesa para evitar un rechazo
        void refetch().catch(() => { });
    }

    return {
        detalle,
        cargando: Boolean(entrenamientoId) && habilitado && loading,
        error,
        reintentar,
    };
}