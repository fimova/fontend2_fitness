import { Link } from "react-router";
import ItemPlan from "../components/plan/ItemPlan.jsx";
import ResumenPlan from "../components/plan/ResumenPlan.jsx";
import usePlanEntrenamiento from "../hooks/usePlanEntrenamiento.js";

export default function MiPlan() {
    const {
        plan,
        cantidadCompletados,
        alternarCompletado,
        quitarEntrenamiento,
    } = usePlanEntrenamiento(); // obtiene el plan, cantidad de sesiones completadas + agregar o quitar

    return (
        <main className="mx-auto min-h-[75vh] max-w-5xl px-5 py-8 sm:py-12">
            <header>
                <p className="text-sm font-bold uppercase tracking-wide text-indigo-700">
                    Tu seguimiento
                </p>

                <h1 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">
                    Mi plan de entrenamiento
                </h1>

                <p className="mt-3 max-w-2xl leading-7 text-slate-600">
                    Organiza tus sesiones y marca cada entrenamiento cuando lo
                    hayas completado
                </p>
            </header>

            <ResumenPlan
                cantidadEntrenamientos={plan.length}
                cantidadCompletados={cantidadCompletados}
            />

            {plan.length === 0 ? (
                <section
                    className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"
                    data-cy="plan-vacio"
                >
                    <h2 className="text-xl font-bold text-slate-950">
                        Tu plan está vacío
                    </h2>

                    <p className="mt-2 text-slate-600">
                        Explora los entrenamientos y agrega sesiones para
                        comenzar tu seguimiento
                    </p>

                    <Link
                        to="/"
                        className="mt-5 inline-flex rounded-lg bg-indigo-700 px-5 py-3 font-bold text-white hover:bg-indigo-800"
                        data-cy="ir-a-entrenamientos"
                    >
                        Explorar entrenamientos
                    </Link>
                </section>
            ) : (
                <section className="mt-10" aria-labelledby="titulo-sesiones-plan">
                    <h2
                        id="titulo-sesiones-plan"
                        className="mb-4 text-xl font-bold text-slate-950"
                    >
                        Sesiones de mi plan
                    </h2>

                    <ul className="space-y-4" data-cy="lista-plan">
                        {plan.map((elemento) => (
                            <ItemPlan
                                key={elemento.id}
                                elemento={elemento}
                                onAlternarCompletado={alternarCompletado}
                                onQuitar={quitarEntrenamiento}
                            />
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
}