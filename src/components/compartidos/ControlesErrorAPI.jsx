import { CODIGOS_ERROR } from "../../constants/erroresApi.js";

// interfaz de los controles de prueba

const CONFIGURACIONES = { // define qué botones mostrar según el servicio: rest o graphql
    rest: {
        titulo: "API REST",
        opciones: [
            {
                codigo: CODIGOS_ERROR.REST_NO_ENCONTRADO,
                selector: "rest-404",
                etiqueta: "Simular REST 404",
            },
            {
                codigo: CODIGOS_ERROR.REST_SERVIDOR,
                selector: "rest-500",
                etiqueta: "Simular error REST 500",
            },
            {
                codigo: CODIGOS_ERROR.REST_TRANSITORIO,
                selector: "rest-transitorio",
                etiqueta: "Simular error REST transitorio",
            },
        ],
    },
    graphql: {
        titulo: "API GraphQL",
        opciones: [
            {
                codigo: CODIGOS_ERROR.GRAPHQL,
                selector: "graphql",
                etiqueta: "Simular error GraphQL",
            },
            {
                codigo: CODIGOS_ERROR.GRAPHQL_TRANSITORIO,
                selector: "graphql-transitorio",
                etiqueta: "Simular error GraphQL transitorio",
            },
        ],
    },
};

export default function ControlesErrorAPI({ // recibe el servicio
    servicio,
    errorActivo = "",
    onActivarError,
    onDesactivarError,
}) {
    const configuracion = CONFIGURACIONES[servicio];

    if (!configuracion) {
        return null; // si recibe un servicio que no está configurado, devuelve null y no muestra nada
    }

    return (
        <section
            className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5"
            aria-labelledby={`titulo-controles-${servicio}`}
            data-cy={`controles-error-${servicio}`}
        >
            <h2
                id={`titulo-controles-${servicio}`}
                className="font-bold text-amber-950"
            >
                Controles de prueba · {configuracion.titulo}
            </h2>

            <p className="mt-1 text-sm text-amber-900">
               Botones para probar los estados de error y recuperación.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
                {configuracion.opciones.map((opcion) => {
                    const activo = errorActivo === opcion.codigo;

                    return (
                        <button
                            key={opcion.codigo} 
                            type="button"
                            aria-pressed={activo} // para tecnologías de asistencia
                            data-cy={`simular-${opcion.selector}`}
                            onClick={() => onActivarError(opcion.codigo)} // lo activa
                            className={`rounded-lg px-3 py-2 text-sm font-semibold ${activo
                                    ? "bg-amber-800 text-white"
                                    : "bg-white text-amber-950 ring-1 ring-amber-300 hover:bg-amber-100"
                                }`}
                        >
                            {opcion.etiqueta}
                        </button>
                    );
                })}

                {errorActivo && onDesactivarError && ( // aparece cuando hay un error activo (para desactivarlo)
                    <button
                        type="button"
                        data-cy={`desactivar-error-${servicio}`}
                        onClick={onDesactivarError}
                        className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100"
                    >
                        Desactivar simulación
                    </button>
                )}
            </div>
        </section>
    );
}