import { Link } from "react-router";

export default function NoEncontrada() {
    return (
        <main className="mx-auto max-w-3xl px-5 py-16 text-center">
            <p className="font-bold text-indigo-700">404</p>
            <h1 className="mt-2 text-3xl font-black text-slate-950">
                No encontramos esta página
            </h1>
            <Link
                to="/"
                className="mt-6 inline-block font-semibold text-indigo-700 hover:underline"
            >
                Volver a los entrenamientos
            </Link>
        </main>
    );
}