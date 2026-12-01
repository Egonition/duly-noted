import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
    plugins: [
        react(),
        ...(mode === "analyze"
            ? [
                visualizer({
                    filename: "reports/bundle-analysis.html",
                    template: "treemap",
                    gzipSize: true,
                    brotliSize: true,
                    open: false,
                }),
            ]
            : []),
    ],

    optimizeDeps: {
        include: [
            "@apollo/client",
            "@apollo/client/react",
        ],
    },

    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: "vendor-react",
                            test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                        },
                        {
                            name: "vendor-ionic",
                            test: /[\\/]node_modules[\\/](@ionic|@stencil|ionicons)[\\/]/,
                        },
                        {
                            name: "vendor-graphql",
                            test: /[\\/]node_modules[\\/](@apollo|graphql|rxjs)[\\/]/,
                        },
                        {
                            name: "vendor-i18n",
                            test: /[\\/]node_modules[\\/](i18next|react-i18next|i18next-browser-languagedetector)[\\/]/,
                        },
                    ],
                },
            },
        },
    },

    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: "./src/setupTests.ts",
    },
}));
