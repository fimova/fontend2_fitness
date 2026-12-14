import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { GRAPHQL_ENDPOINT } from "./endpoint.js";

// configura apollo client
const origen = globalThis.location?.origin ?? "http://localhost";
const endpointAbsoluto = new URL(GRAPHQL_ENDPOINT, origen).href;

export const apolloClient = new ApolloClient({
    link: new HttpLink({ uri: endpointAbsoluto }), // para enviar consultas como http
    cache: new InMemoryCache({
        // los handlers de MSW devuelven las propiedades de la consulta,
        // pero no agregan automáticamente __typename
        addTypename: false,
    }),
});