export default function PresentacionEntrenamientos() {
    return (
        <section
            className="bg-linear-to-r from-blue-700 via-indigo-700 to-cyan-700 text-white"
            aria-labelledby="titulo-presentacion"
        >
            <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
                    Entrenamiento a tu ritmo
                </p>

                <h1
                    id="titulo-presentacion"
                    className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl"
                >
                    Construye la rutina que tú necesitas
                </h1>

                <p className="mt-5 max-w-2xl leading-7 text-blue-50">
                    Explora sesiones de cardio, fuerza y movilidad, y encuentra
                    entrenamientos que se ajusten a tus objetivos.
                </p>

                <a
                    href="#catalogo"
                    className="mt-8 inline-flex rounded-lg bg-cyan-300 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200"
                >
                    Explorar entrenamientos
                </a>
            </div>
        </section>
    );
}