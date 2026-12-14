import { describe, expect, it, vi } from "vitest";
import { handlers } from "./handlers.js";

const mocks = vi.hoisted(() => ({
    setupWorker: vi.fn(),
}));

vi.mock("msw/browser", () => ({
    setupWorker: mocks.setupWorker,
}));

describe("worker de MSW para el navegador", () => {
    it("registra los handlers y exporta el worker creado", async () => {
        const workerFalso = { start: vi.fn() };
        mocks.setupWorker.mockReturnValue(workerFalso);

        const { worker } = await import("./browser.js");

        expect(mocks.setupWorker).toHaveBeenCalledOnce();
        expect(mocks.setupWorker).toHaveBeenCalledWith(...handlers);
        expect(worker).toBe(workerFalso);
    });
});