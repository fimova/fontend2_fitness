import { Link, useParams, useSearchParams } from "react-router";
import ControlesErrorAPI from "../components/compartidos/ControlesErrorAPI.jsx";
import EstadoCarga from "../components/compartidos/EstadoCarga.jsx";
import EstadoError from "../components/compartidos/EstadoError.jsx";
import DetalleEntrenamiento from "../components/entrenamientos/DetalleEntrenamiento.jsx";
import { CODIGOS_ERROR, ERRORES_REST } from "../constants/erroresApi.js";
import useDetalleEntrenamiento from "../hooks/useDetalleEntrenamiento.js";
import useEntrenamientos from "../hooks/useEntrenamientos.js";
import usePlanEntrenamiento from "../hooks/usePlanEntrenamiento.js";

export default function DetalleEntrenamientoPage() {
    const { id } = useParams(); // obtiene el id del entrenamiento de la ruta
    const [searchParams, setSearchParams] = useSearchParams(); // lee y actualiza los parámetros de la URL

    const parametroError = searchParams.get("error") ?? ""; // qué error se quiere simular

    const errorId = searchParams.get("errorId") ?? ""; // id nuevo para cada activación del error REST transitorio

    const codigoErrorREST = ERRORES_REST.includes(parametroError)
        ? parametroError
        : "";

    const simularErrorGraphQL =
        parametroError === CODIGOS_ERROR.GRAPHQL;

    const simularErrorGraphQLTransitorio =
        parametroError === CODIGOS_ERROR.GRAPHQL_TRANSITORIO;

    const codigoErrorGraphQL = simularErrorGraphQL
        ? CODIGOS_ERROR.GRAPHQL
        : simularErrorGraphQLTransitorio
            ? CODIGOS_ERROR.GRAPHQL_TRANSITORIO
            : "";

    const {
        entrenamientos,
        cargando: cargandoEntrenamientos,
        error: errorREST,
        reintentar: reintentarREST,
    } = useEntrenamientos(codigoErrorREST, errorId); // recibe el código REST y ese id y pasa el hook

    const entrenamiento =
        entrenamientos.find((item) => item.id === id) ?? null;

    const puedeConsultarDetalle =
        !cargandoEntrenamientos && !errorREST && Boolean(entrenamiento); // permite consultar sus datos graphQL

    const {
        detalle,
        cargando: cargandoDetalle,
        error: errorGraphQL,
        reintentar: reintentarGraphQL,
    } = useDetalleEntrenamiento(id, {
        habilitado: puedeConsultarDetalle,
        simularError: simularErrorGraphQL,
        simularErrorTransitorio: simularErrorGraphQLTransitorio,
    });

    const {
        plan,
        agregarEntrenamiento,
        quitarEntrenamiento,
    } = usePlanEntrenamiento();

    const entrenamientoEnPlan = Boolean(
        entrenamiento &&
        plan.some((elemento) => elemento.id === entrenamiento.id),
    );

    function alternarEntrenamientoEnPlan() {
        if (!entrenamiento) {
            return;
        }

        if (entrenamientoEnPlan) {
            quitarEntrenamiento(entrenamiento.id);
        } else {
            agregarEntrenamiento(entrenamiento);
        }
    }

    function actualizarError(tipoError) { // cambia los parámetros de la URL
        const nuevosParametros = new URLSearchParams(searchParams);

        if (tipoError) {
            nuevosParametros.set("error", tipoError);

            if (tipoError === CODIGOS_ERROR.REST_TRANSITORIO) {
                const nuevoId =
                    `${Date.now()}-${Math.random().toString(36).slice(2)}`;

                nuevosParametros.set("errorId", nuevoId);
            } else {
                nuevosParametros.delete("errorId");
            }
        } else {
            nuevosParametros.delete("error");
            nuevosParametros.delete("errorId");
        }

        setSearchParams(nuevosParametros, { replace: true });
    }

    let contenido;

    if (cargandoEntrenamientos) {
        contenido = (
            <EstadoCarga mensaje="Cargando información del entrenamiento..." />
        );
    } else if (errorREST) {
        contenido = (
            <EstadoError
                titulo="No se pudieron cargar los entrenamientos"
                mensaje={errorREST.message}
                onReintentar={reintentarREST}
                onDesactivarError={
                    codigoErrorREST ? () => actualizarError("") : undefined
                }
            />
        );
    } else if (!entrenamiento) {
        contenido = (
            <section
                className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"
                data-cy="entrenamiento-no-encontrado"
            >
                <h1 className="text-2xl font-bold text-slate-950">
                    Entrenamiento no encontrado
                </h1>

                <p className="mt-2 text-slate-600">
                    No se encontró un entrenamiento con ese identificador.
                </p>
            </section>
        );
    } else if (cargandoDetalle) {
        contenido = <EstadoCarga mensaje="Cargando ejercicios..." />;
    } else if (errorGraphQL) {
        contenido = (
            <EstadoError
                titulo="No se pudieron cargar los ejercicios"
                mensaje={errorGraphQL.message}
                onReintentar={reintentarGraphQL}
                onDesactivarError={
                    codigoErrorGraphQL
                        ? () => actualizarError("")
                        : undefined
                }
            />
        );
    } else if (detalle) {
        contenido = (
            <DetalleEntrenamiento
                entrenamiento={entrenamiento}
                detalle={detalle}
                enPlan={entrenamientoEnPlan}
                onAlternarPlan={alternarEntrenamientoEnPlan}
            />
        );
    } else {
        contenido = (
            <EstadoError
                titulo="No recibimos el detalle del entrenamiento"
                mensaje="Intenta cargar nuevamente sus ejercicios."
                onReintentar={reintentarGraphQL}
            />
        );
    }

    return (
        <main className="mx-auto min-h-[75vh] max-w-4xl px-5 py-8 sm:py-12">
            <Link
                to="/"
                className="font-semibold text-indigo-700 hover:underline"
            >
                Volver a entrenamientos
            </Link>

            {contenido}

            <ControlesErrorAPI
                servicio="rest"
                errorActivo={codigoErrorREST}
                onActivarError={actualizarError}
                onDesactivarError={() => actualizarError("")}
            />

            <ControlesErrorAPI
                servicio="graphql"
                errorActivo={codigoErrorGraphQL}
                onActivarError={actualizarError}
                onDesactivarError={() => actualizarError("")}
            />
        </main>
    );
}