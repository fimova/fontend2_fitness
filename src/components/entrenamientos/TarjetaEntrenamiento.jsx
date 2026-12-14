import { Link } from "react-router";

const ESTILOS_CATEGORIA = {
    Cardio: "bg-rose-100 text-rose-800",
    Fuerza: "bg-indigo-100 text-indigo-800",
    Movilidad: "bg-emerald-100 text-emerald-800",
};

// representa un entrenamiento individual
export default function TarjetaEntrenamiento({ entrenamiento }) {
    const estiloCategoria =
        ESTILOS_CATEGORIA[entrenamiento.categoria] ??
        "bg-slate-100 text-slate-800";

    return (
        <article
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            data-cy="tarjeta-entrenamiento"
        >
            <div className="flex items-start justify-between gap-4">
                <h3
                    className="text-xl font-bold text-slate-950"
                    data-cy="nombre-entrenamiento"
                >
                    {entrenamiento.titulo}
                </h3>

                <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${estiloCategoria}`}
                    data-cy="categoria-entrenamiento"
                >
                    {entrenamiento.categoria}
                </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-600">
                {entrenamiento.descripcion}
            </p>

            <p className="mt-5 text-sm font-semibold text-slate-700">
                Duración: {entrenamiento.duracionMinutos} minutos
            </p>

            <p className="mt-1 text-sm text-slate-500">
                Nivel: {entrenamiento.nivel}
            </p>

            <Link
                to={`/entrenamientos/${entrenamiento.id}`}
                className="mt-6 inline-flex font-bold text-indigo-700 hover:text-indigo-900 hover:underline"
                data-cy="ver-detalle"
                aria-label={`Ver detalles de ${entrenamiento.titulo}`}
            >
                Ver detalles
                <span className="ml-2" aria-hidden="true">→</span>
            </Link>
        </article>
    );
}