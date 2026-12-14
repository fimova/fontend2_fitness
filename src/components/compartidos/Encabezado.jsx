import { Link } from "react-router";
import usePlanEntrenamiento from "../../hooks/usePlanEntrenamiento.js";

export default function Encabezado() {
    const { plan } = usePlanEntrenamiento();

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
                <Link
                    to="/"
                    className="text-lg font-black tracking-tight text-slate-950"
                    aria-label="Inicio de Fitness FM"
                >
                    Fitness <span className="text-indigo-700">FM</span>
                </Link>

                <nav
                    aria-label="Navegación principal"
                    className="flex items-center gap-5"
                >
                    <Link
                        to="/"
                        className="font-semibold text-slate-700 hover:text-indigo-700"
                    >
                        Entrenamientos
                    </Link>

                    <Link
                        to="/mi-plan"
                        className="flex items-center gap-2 font-semibold text-slate-700 hover:text-indigo-700"
                        data-cy="nav-mi-plan"
                    >
                        Mi plan
                        <span
                            className="rounded-full bg-indigo-100 px-2 py-0.5 text-sm text-indigo-800"
                            data-cy="contador-plan"
                        >
                            {plan.length}
                        </span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}