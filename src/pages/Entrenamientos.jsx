import { useSearchParams } from "react-router";
import ControlesErrorAPI from "../components/compartidos/ControlesErrorAPI.jsx";
import ListaEntrenamientos from "../components/entrenamientos/ListaEntrenamientos.jsx";
import PresentacionEntrenamientos from "../components/entrenamientos/PresentacionEntrenamientos.jsx";
import useEntrenamientos from "../hooks/useEntrenamientos.js";
import { CODIGOS_ERROR, ERRORES_REST } from "../constants/erroresApi.js";

// coordinadora del catálogo
export default function Entrenamientos() {
    const [searchParams, setSearchParams] = useSearchParams(); // lee y modifica los parámetros de la URL

    const parametroError = searchParams.get("error") ?? ""; //  toma el valor de error
    const codigoError = ERRORES_REST.includes(parametroError) //  comprueba que sea uno de los errores REST establecidos
        ? parametroError
        : "";

    const errorId = searchParams.get("errorId") ?? ""; // identifica una activación concreta del error transitorio

    const {
        entrenamientos,
        cargando,
        error,
        reintentar,
    } = useEntrenamientos(codigoError, errorId);

    function actualizarError(tipoError) {
        const nuevosParametros = new URLSearchParams(searchParams);

        if (tipoError) {
            nuevosParametros.set("error", tipoError);

            if (tipoError === CODIGOS_ERROR.REST_TRANSITORIO) {
                const nuevoId =
                    `${Date.now()}-${Math.random().toString(36).slice(2)}`;

                nuevosParametros.set("errorId", nuevoId);
            } else {
                nuevosParametros.delete("errorId");
            }
        } else {
            nuevosParametros.delete("error");
            nuevosParametros.delete("errorId");
        }

        setSearchParams(nuevosParametros, { replace: true });
    }

    return (
        <main className="min-h-[75vh]">
            <PresentacionEntrenamientos />

            <div className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
                <ListaEntrenamientos
                    entrenamientos={entrenamientos}
                    cargando={cargando}
                    error={error}
                    onReintentar={reintentar}
                    onDesactivarError={
                        codigoError ? () => actualizarError("") : undefined
                    }
                />

                <ControlesErrorAPI
                    servicio="rest"
                    errorActivo={codigoError}
                    onActivarError={actualizarError}
                    onDesactivarError={() => actualizarError("")}
                />
            </div>
        </main>
    );
}