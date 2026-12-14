import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { setupServer } from "msw/node";
import { limpiarCacheEntrenamientos } from "../api.js";
import {
    handlers,
    reiniciarErroresTransitorios,
} from "../mocks/handlers.js";

const datosLocalStorage = new Map(); // crea un almacenamiento en memoria sin datos reales

const localStorageDePrueba = { //sustituye local storage para las pruebas
    get length() {
        return datosLocalStorage.size;
    },

    clear() {
        datosLocalStorage.clear();
    },

    getItem(clave) {
        return datosLocalStorage.get(String(clave)) ?? null;
    },

    key(indice) {
        return [...datosLocalStorage.keys()][indice] ?? null;
    },

    removeItem(clave) {
        datosLocalStorage.delete(String(clave));
    },

    setItem(clave, valor) {
        datosLocalStorage.set(String(clave), String(valor));
    },
};

Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: localStorageDePrueba,
});

export const server = setupServer(...handlers);

beforeAll(() => {
    server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
    cleanup();
    server.resetHandlers();
    reiniciarErroresTransitorios();
    limpiarCacheEntrenamientos();
    window.localStorage.clear();
});

afterAll(() => {
    server.close();
});