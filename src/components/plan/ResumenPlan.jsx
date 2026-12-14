export default function ResumenPlan({ // muestra el avance general del plan
    cantidadEntrenamientos,
    cantidadCompletados,
}) {
    const porcentaje =
        cantidadEntrenamientos === 0
            ? 0
            : Math.round(
                (cantidadCompletados / cantidadEntrenamientos) * 100,
            );

    return (
        <section
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"
            aria-labelledby="titulo-progreso-plan"
            data-cy="resumen-plan"
        >
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2
                        id="titulo-progreso-plan"
                        className="text-xl font-bold text-slate-950"
                    >
                        Tu progreso
                    </h2>

                    <p className="mt-1 text-slate-600" data-cy="progreso-plan">
                        {cantidadCompletados} de {cantidadEntrenamientos}{" "}
                        entrenamientos completados
                    </p>
                </div>

                <p className="text-2xl font-black text-indigo-700">
                    {porcentaje}%
                </p>
            </div>

            <div
                className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Progreso del plan"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={porcentaje}
            >
                <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${porcentaje}%` }}
                />
            </div>
        </section>
    );
}