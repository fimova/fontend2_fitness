export default function EstadoError({ // para probar errores
    titulo,
    mensaje,
    onReintentar,
    onDesactivarError,
}) {
    return (
        <section
            className="rounded-2xl border border-red-200 bg-red-50 p-6"
            role="alert"
            data-cy="estado-error"
        >
            <h3 className="text-lg font-bold text-red-900">{titulo}</h3>
            <p className="mt-2 text-sm text-red-800">{mensaje}</p>

            <div className="mt-5 flex flex-wrap gap-3">
                <button
                    type="button"
                    onClick={onReintentar}
                    className="rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
                    data-cy="reintentar"
                >
                    Reintentar
                </button>

                {onDesactivarError && (
                    <button
                        type="button"
                        onClick={onDesactivarError}
                        className="rounded-lg border border-red-300 bg-white px-4 py-2 font-semibold text-red-800 hover:bg-red-100"
                        data-cy="desactivar-error"
                    >
                        Desactivar error simulado
                    </button>
                )}
            </div>
        </section>
    );
}