import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.js";

// prepara MSW para el navegador
export const worker = setupWorker(...handlers);