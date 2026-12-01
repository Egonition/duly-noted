import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
    plugins: [
        react(),
    ],

    optimizeDeps: {
        include: [
            "@apollo/client",
            "@apollo/client/react",
        ],
    },

    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./src/setupTests.ts",
    },
});