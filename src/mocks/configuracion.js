export function resolverMocksHabilitados({ // decide si se habilita MSW
    enDesarrollo,
    configuracion,
}) {
    // una variable explícita siempre tiene prioridad sobre el entorno
    if (configuracion === "true") {
        return true;
    }

    if (configuracion === "false") {
        return false;
    }

    // si no se configuró la variable, MSW se usa solo en desarrollo
    return enDesarrollo;
}