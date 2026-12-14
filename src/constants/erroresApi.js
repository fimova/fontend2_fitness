export const CODIGOS_ERROR = Object.freeze({
    REST_NO_ENCONTRADO: "404",
    REST_SERVIDOR: "500",
    REST_TRANSITORIO: "500-una-vez",
    GRAPHQL: "graphql",
    GRAPHQL_TRANSITORIO: "graphql-una-vez",
});

export const ERRORES_REST = Object.freeze([
    CODIGOS_ERROR.REST_NO_ENCONTRADO,
    CODIGOS_ERROR.REST_SERVIDOR,
    CODIGOS_ERROR.REST_TRANSITORIO,
]);