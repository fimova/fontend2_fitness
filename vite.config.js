import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitest/config";
import { env } from "node:process";

const nombreRepositorio = env.GITHUB_REPOSITORY?.split("/")[1];

const base =
    env.GITHUB_ACTIONS === "true" &&
        nombreRepositorio &&
        !nombreRepositorio.endsWith(".github.io")
        ? `/${nombreRepositorio}/`
        : "/";

export default defineConfig({
    base,
    plugins: [react(), tailwindcss()],

    test: {
        environment: "jsdom",
        environmentOptions: {
            jsdom: { url: "http://localhost:5173/" },
        },
        setupFiles: ["./src/test/setup.js"],

        coverage: {
            provider: "v8",
            include: ["src/**/*.{js,jsx}"],
            exclude: [
                "src/test/**",
                "src/**/*.test.{js,jsx}",
                "src/**/*.spec.{js,jsx}",
            ],
            reporter: ["text", "html"],
            thresholds: {
                statements: 90,
                functions: 90,
                lines: 90,
            },
        },
    },
});