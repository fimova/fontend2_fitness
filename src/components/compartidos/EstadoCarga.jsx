export default function EstadoCarga({ mensaje = "Cargando..." }) {
    return (
        <div
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600"
            role="status"
            aria-live="polite"
            data-cy="estado-carga"
        >
            <span
                className="mx-auto mb-4 block size-8 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
                aria-hidden="true"
            />
            <p>{mensaje}</p>
        </div>
    );
}