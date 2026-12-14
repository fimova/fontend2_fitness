import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from "vitest";

const mocks = vi.hoisted(() => ({
    createRoot: vi.fn(),
    renderRoot: vi.fn(),
    startWorker: vi.fn(),
    resolverMocksHabilitados: vi.fn(),
}));

vi.mock("react-dom/client", () => ({
    createRoot: mocks.createRoot,
}));

vi.mock("./mocks/configuracion.js", () => ({
    resolverMocksHabilitados: mocks.resolverMocksHabilitados,
}));

vi.mock("./mocks/browser.js", () => ({
    worker: {
        start: mocks.startWorker,
    },
}));

beforeEach(() => {
    vi.resetModules();

    mocks.createRoot.mockReset();
    mocks.renderRoot.mockReset();
    mocks.startWorker.mockReset();
    mocks.resolverMocksHabilitados.mockReset();

    mocks.createRoot.mockReturnValue({ render: mocks.renderRoot });
    mocks.startWorker.mockResolvedValue(undefined);
    mocks.resolverMocksHabilitados.mockReturnValue(false);

    vi.stubEnv("DEV", true);
    document.body.innerHTML = '<div id="root"></div>';
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
});

describe("arranque de la aplicación", () => {
    it("renderiza la aplicación sin iniciar el worker si MSW está deshabilitado", async () => {
        await import("./main.jsx");

        expect(mocks.resolverMocksHabilitados).toHaveBeenCalled();
        expect(mocks.startWorker).not.toHaveBeenCalled();
        expect(mocks.createRoot).toHaveBeenCalledWith(
            document.getElementById("root"),
        );
        expect(mocks.renderRoot).toHaveBeenCalledOnce();
    });

    it("inicia MSW y avisa en desarrollo por solicitudes sin handler", async () => {
        mocks.resolverMocksHabilitados.mockReturnValue(true);

        await import("./main.jsx");

        await vi.waitFor(() => {
            expect(mocks.renderRoot).toHaveBeenCalledOnce();
        });

        expect(mocks.startWorker).toHaveBeenCalledOnce();

        const [opciones] = mocks.startWorker.mock.calls[0];
        const warning = vi.fn();
        const print = { warning };

        opciones.onUnhandledRequest(
            { mode: "navigate", destination: "document" },
            print,
        );
        expect(warning).not.toHaveBeenCalled();

        opciones.onUnhandledRequest(
            { mode: "cors", destination: "" },
            print,
        );
        expect(warning).toHaveBeenCalledOnce();
    });

    it("no avisa por solicitudes sin handler fuera de desarrollo", async () => {
        vi.stubEnv("DEV", false);
        mocks.resolverMocksHabilitados.mockReturnValue(true);

        await import("./main.jsx");

        await vi.waitFor(() => {
            expect(mocks.renderRoot).toHaveBeenCalledOnce();
        });

        const [opciones] = mocks.startWorker.mock.calls[0];
        const warning = vi.fn();

        opciones.onUnhandledRequest(
            { mode: "cors", destination: "" },
            { warning },
        );

        expect(warning).not.toHaveBeenCalled();
    });

    it("muestra un mensaje si falla la inicialización", async () => {
        const error = new Error("No se pudo iniciar MSW.");
        const consoleError = vi
            .spyOn(console, "error")
            .mockImplementation(() => { });

        mocks.resolverMocksHabilitados.mockReturnValue(true);
        mocks.startWorker.mockRejectedValueOnce(error);

        await import("./main.jsx");

        await vi.waitFor(() => {
            expect(document.getElementById("root")).toHaveTextContent(
                "No se pudo iniciar la aplicación.",
            );
        });

        expect(consoleError).toHaveBeenCalledWith(
            "No se pudo iniciar la aplicación:",
            error,
        );
    });

    it("registra un error claro si falta el elemento raíz", async () => {
        document.body.innerHTML = "";

        const consoleError = vi
            .spyOn(console, "error")
            .mockImplementation(() => { });

        await import("./main.jsx");

        await vi.waitFor(() => {
            expect(consoleError).toHaveBeenCalled();
        });

        expect(consoleError).toHaveBeenCalledWith(
            "No se pudo iniciar la aplicación:",
            expect.objectContaining({
                message: "No se encontró el elemento raíz de la aplicación.",
            }),
        );
    });
});