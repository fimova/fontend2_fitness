import { describe, expect, it } from "vitest";
import { resolverMocksHabilitados } from "./configuracion.js";

describe("resolverMocksHabilitados", () => {
    it("habilita MSW cuando la configuración explícita es true", () => {
        expect(
            resolverMocksHabilitados({
                enDesarrollo: false,
                configuracion: "true",
            }),
        ).toBe(true);
    });

    it("deshabilita MSW cuando la configuración explícita es false", () => {
        expect(
            resolverMocksHabilitados({
                enDesarrollo: true,
                configuracion: "false",
            }),
        ).toBe(false);
    });

    it("habilita MSW en desarrollo cuando no hay configuración explícita", () => {
        expect(
            resolverMocksHabilitados({
                enDesarrollo: true,
                configuracion: undefined,
            }),
        ).toBe(true);
    });

    it("deshabilita MSW fuera de desarrollo cuando no hay configuración explícita", () => {
        expect(
            resolverMocksHabilitados({
                enDesarrollo: false,
                configuracion: undefined,
            }),
        ).toBe(false);
    });
});