import { ApolloProvider } from "@apollo/client/react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { apolloClient } from "./graphql/client.js";
import { resolverMocksHabilitados } from "./mocks/configuracion.js";
import "./index.css";
import { PlanEntrenamientoProvider } from "./context/PlanEntrenamientoContext.jsx";

// punto de entrada a la app. prepara servicios y contexto
async function iniciarAplicacion() {
    const usarMocks = resolverMocksHabilitados({ // decide si usar MSW
        enDesarrollo: import.meta.env.DEV,
        configuracion: import.meta.env.VITE_MSW_ENABLED, // esta config tiene prioridad a menos que no esté definida
    });

    const basename =
        import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

    if (usarMocks) {
        const { worker } = await import("./mocks/browser.js");

        await worker.start({
            // en desarrollo: avisa si una petición no tiene un handler
            // fuera de desarrollo: deja pasar las peticiones no interceptadas
            onUnhandledRequest(request, print) {
                const esNavegacion =
                    request.mode === "navigate" ||
                    request.destination === "document";

                if (esNavegacion) {
                    return;
                }

                if (import.meta.env.DEV) {
                    print.warning();
                }
            },
            serviceWorker: {
                url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
                options: {
                    scope: import.meta.env.BASE_URL,
                },
            },
        });
    }

    const elementoRaiz = document.getElementById("root");

    if (!elementoRaiz) {
        throw new Error("No se encontró el elemento raíz de la aplicación.");
    }

    createRoot(elementoRaiz).render(
        <ApolloProvider client={apolloClient}>
            <BrowserRouter basename={basename}>
                <PlanEntrenamientoProvider>
                    <App />
                </PlanEntrenamientoProvider>
            </BrowserRouter>
        </ApolloProvider>,
    );
}

iniciarAplicacion().catch((error) => {
    console.error("No se pudo iniciar la aplicación:", error);

    const elementoRaiz = document.getElementById("root");

    if (elementoRaiz) {
        elementoRaiz.textContent =
            "No se pudo iniciar la aplicación. Revise la consola del navegador.";
    }
});