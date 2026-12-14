import { Link } from "react-router";

// representa una sesión del plan
export default function ItemPlan({ 
    elemento,
    onAlternarCompletado,
    onQuitar,
}) {
    const { entrenamiento, completado } = elemento;

    return (
        <li
            className={`rounded-2xl border bg-white p-5 ${completado
                    ? "border-emerald-300"
                    : "border-slate-200"
                }`}
            data-cy="item-plan"
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <Link
                        to={`/entrenamientos/${entrenamiento.id}`}
                        className="text-lg font-bold text-slate-950 hover:text-indigo-700 hover:underline"
                        data-cy="detalle-item-plan"
                    >
                        {entrenamiento.titulo}
                    </Link>

                    <p className="mt-2 text-sm text-slate-600">
                        {entrenamiento.categoria}
                        {" · "}
                        {entrenamiento.duracionMinutos} minutos
                    </p>

                    <p
                        className={`mt-2 text-sm font-semibold ${completado
                                ? "text-emerald-700"
                                : "text-slate-500"
                            }`}
                        data-cy="estado-item-plan"
                    >
                        {completado ? "Completado" : "Pendiente"}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        aria-pressed={completado}
                        onClick={() => onAlternarCompletado(elemento.id)}
                        className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
                        data-cy="alternar-completado"
                    >
                        {completado
                            ? "Marcar como pendiente"
                            : "Marcar como completado"}
                    </button>

                    <button
                        type="button"
                        onClick={() => onQuitar(elemento.id)}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        data-cy="quitar-del-plan"
                    >
                        Quitar
                    </button>
                </div>
            </div>
        </li>
    );
}