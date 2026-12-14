import { graphql, http, HttpResponse } from "msw";
import { CODIGOS_ERROR } from "../constants/erroresApi.js";
import {
    DETALLES_ENTRENAMIENTO,
    ENTRENAMIENTOS,
} from "./datosEntrenamientos.js";

// aquí se define qué respuestas simular

const erroresRESTTransitorios = new Set();
const erroresGraphQLTransitorios = new Set();

function respuestaErrorGraphQL(mensaje) {
    // graphQL puede comunicar errores con HTTP 200 y una propiedad errors
    return HttpResponse.json({
        errors: [{ message: mensaje }],
    });
}

export function reiniciarErroresTransitorios() {
    erroresRESTTransitorios.clear();
    erroresGraphQLTransitorios.clear();
}

export const handlers = [
    http.get(/\/api\/entrenamientos$/, ({ request }) => {
        const parametros = new URL(request.url).searchParams;
        const codigoError = parametros.get("error");
        const identificadorSimulacion =
            parametros.get("errorId") || codigoError;

        if (codigoError === CODIGOS_ERROR.REST_NO_ENCONTRADO) {
            return HttpResponse.json(
                { mensaje: "No se encontraron entrenamientos." },
                { status: 404 },
            );
        }

        if (codigoError === CODIGOS_ERROR.REST_SERVIDOR) {
            return HttpResponse.json(
                { mensaje: "El servicio de entrenamientos no está disponible." },
                { status: 500 },
            );
        }

        if (
            codigoError === CODIGOS_ERROR.REST_TRANSITORIO
            && !erroresRESTTransitorios.has(identificadorSimulacion)
        ) {
            erroresRESTTransitorios.add(identificadorSimulacion);

            return HttpResponse.json(
                { mensaje: "Error transitorio del servicio de entrenamientos." },
                { status: 500 },
            );
        }

        return HttpResponse.json(ENTRENAMIENTOS);
    }),

    graphql.query(
        "ObtenerDetalleEntrenamiento",
        ({ variables }) => {
            const {
                entrenamientoId,
                simularError,
                simularErrorTransitorio,
            } = variables;

            if (simularError) {
                return respuestaErrorGraphQL(
                    "No se pudo cargar el detalle del entrenamiento.",
                );
            }

            if (
                simularErrorTransitorio
                && !erroresGraphQLTransitorios.has(entrenamientoId)
            ) {
                erroresGraphQLTransitorios.add(entrenamientoId);

                return respuestaErrorGraphQL(
                    "Fallo transitorio al cargar el entrenamiento.",
                );
            }

            const detalle = DETALLES_ENTRENAMIENTO[entrenamientoId];

            if (!detalle) {
                return respuestaErrorGraphQL(
                    `No existe el entrenamiento "${entrenamientoId}".`,
                );
            }

            return HttpResponse.json({
                data: {
                    detalleEntrenamiento: detalle,
                },
            });
        },
    ),
];