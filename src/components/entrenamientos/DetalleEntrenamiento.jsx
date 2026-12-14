import ListaEjercicios from "./ListaEjercicios.jsx";

// reresenta la información de una sesión
export default function DetalleEntrenamiento({
    entrenamiento,
    detalle,
    enPlan,
    onAlternarPlan,
}) {
    return (
        <article
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            data-cy="detalle-entrenamiento"
        >
            <header>
                <p className="text-sm font-bold uppercase tracking-wide text-indigo-700">
                    {entrenamiento.categoria}
                </p>

                <h1
                    className="mt-2 text-3xl font-black text-slate-950"
                    data-cy="titulo-detalle"
                >
                    {entrenamiento.titulo}
                </h1>

                <p className="mt-3 leading-7 text-slate-600">
                    {entrenamiento.descripcion}
                </p>

                <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-700">
                    <span className="rounded-full bg-slate-100 px-3 py-1">
                        {entrenamiento.duracionMinutos} minutos
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-1">
                        Nivel: {entrenamiento.nivel}
                    </span>

                    <span
                        className="rounded-full bg-amber-100 px-3 py-1 text-amber-900"
                        data-cy="calorias"
                    >
                        {detalle.caloriasQuemadas} calorías estimadas
                    </span>
                </div>

                <div className="mt-6">
                    <button
                        type="button"
                        aria-pressed={enPlan}
                        onClick={onAlternarPlan}
                        className={`rounded-lg px-5 py-3 font-bold text-white ${
                            enPlan
                                ? "bg-slate-700 hover:bg-slate-800"
                                : "bg-indigo-700 hover:bg-indigo-800"
                        }`}
                        data-cy="alternar-plan"
                    >
                        {enPlan ? "Quitar del plan" : "Agregar a mi plan"}
                    </button>

                    <p
                        className="mt-2 text-sm text-slate-600"
                        aria-live="polite"
                    >
                        {enPlan
                            ? "Este entrenamiento está en tu plan."
                            : "Puedes agregar esta sesión a tu plan de entrenamiento."}
                    </p>
                </div>
            </header>

            <section className="mt-8" aria-labelledby="titulo-ejercicios">
                <h2
                    id="titulo-ejercicios"
                    className="mb-4 text-xl font-bold text-slate-950"
                >
                    Ejercicios de esta sesión
                </h2>

                <ListaEjercicios ejercicios={detalle.ejercicios} />
            </section>
        </article>
    );
}