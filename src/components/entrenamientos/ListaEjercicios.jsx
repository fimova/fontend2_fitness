// muestra los ejercicios de un entrenamiento
export default function ListaEjercicios({ ejercicios }) {
    if (!ejercicios?.length) {
        return (
            <p className="rounded-xl bg-slate-50 p-4 text-slate-600">
                Este entrenamiento todavía no tiene ejercicios registrados.
            </p>
        );
    }

    return (
        <ol className="space-y-3" data-cy="lista-ejercicios">
            {ejercicios.map((ejercicio, indice) => (
                <li
                    key={`${ejercicio.nombre}-${indice}`}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                    data-cy="ejercicio"
                >
                    <h3 className="font-bold text-slate-900">
                        {ejercicio.nombre}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">
                        Series: {ejercicio.series}
                        {" · "}
                        Repeticiones: {ejercicio.repeticiones}
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                        Duración: {ejercicio.duracionMinutos} min
                    </p>

                    {ejercicio.descansoSegundos > 0 && (
                        <p className="mt-1 text-sm text-slate-500">
                            Descanso: {ejercicio.descansoSegundos} segundos
                        </p>
                    )}
                </li>
            ))}
        </ol>
    );
}