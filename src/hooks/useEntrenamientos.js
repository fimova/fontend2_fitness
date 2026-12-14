import { useEffect, useState } from "react";
import { obtenerEntrenamientos } from "../api.js";

export default function useEntrenamientos(codigoError = "", errorId = "") {
    const [intento, setIntento] = useState(0); // cuenta cuántas veces se ha pedido reintentar
    const [resultado, setResultado] = useState(null); // guarda los datos de la última solicitud y con qué parámetros se hizo

    // llama a obtenerEntrenamientos y le pasa el código de error y 
    // el errorId que vienen de la página
    useEffect(() => { 
        const controller = new AbortController(); //  cancela una solicitud anterior cuando cambian sus parámetros o se desmonta el componente

        obtenerEntrenamientos({
            signal: controller.signal,
            error: codigoError,
            errorId,
        })
            .then((entrenamientos) => {
                if (!controller.signal.aborted) {
                    setResultado({
                        codigoError,
                        errorId,
                        intento,
                        entrenamientos,
                        error: null,
                    });
                }
            })
            .catch((error) => {
                if (controller.signal.aborted || error?.name === "AbortError") {
                    return;
                }

                setResultado({
                    codigoError,
                    errorId,
                    intento,
                    entrenamientos: [],
                    error,
                });
            });

        return () => controller.abort();
    }, [codigoError, errorId, intento]);

    // si cambia el código de error o se reintenta, se muestra carga
    // hasta recibir el resultado de esa solicitud
    const resultadoActual =
        resultado?.codigoError === codigoError
            && resultado?.errorId === errorId
            && resultado?.intento === intento
            ? resultado
            : null;

    function reintentar() {
        setIntento((anterior) => anterior + 1);
    }

    return {
        entrenamientos: resultadoActual?.entrenamientos ?? [],
        cargando: resultadoActual === null,
        error: resultadoActual?.error ?? null,
        reintentar,
    };
}