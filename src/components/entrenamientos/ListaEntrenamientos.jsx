import EstadoError from "../compartidos/EstadoError.jsx";
import EstadoCarga from "../compartidos/EstadoCarga.jsx";
import TarjetaEntrenamiento from "./TarjetaEntrenamiento.jsx";

export default function ListaEntrenamientos({
    entrenamientos,
    cargando,
    error,
    onReintentar,
    onDesactivarError,
}) {
    return (
        <section
            id="catalogo"
            className="mt-12 scroll-mt-24"
            aria-labelledby="titulo-catalogo"
        >
            <div className="mb-6">
                <p className="text-sm font-bold uppercase tracking-wide text-indigo-700">
                    Encuentra tu próxima sesión
                </p>

                <h2
                    id="titulo-catalogo"
                    className="mt-2 text-3xl font-black text-slate-950"
                >
                    Entrenamientos disponibles
                </h2>
            </div>

            {cargando ? (
                <EstadoCarga mensaje="Cargando entrenamientos..." />
            ) : error ? (
                <EstadoError
                    titulo="No se pudieron cargar los entrenamientos"
                    mensaje={error.message}
                    onReintentar={onReintentar}
                    onDesactivarError={onDesactivarError}
                />
            ) : entrenamientos.length === 0 ? (
                <p
                    className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600"
                    data-cy="sin-entrenamientos"
                >
                    No hay entrenamientos disponibles por ahora.
                </p>
            ) : (
                <div
                    className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
                    data-cy="lista-entrenamientos"
                >
                    {entrenamientos.map((entrenamiento) => (
                        <TarjetaEntrenamiento
                            key={entrenamiento.id}
                            entrenamiento={entrenamiento}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}