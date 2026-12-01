import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: [
        "../src/**/*.mdx",
        "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    ],

    addons: [
        "@storybook/addon-docs",
    ],

    framework: {
        name: "@storybook/react-vite",
        options: {},
    },

    async viteFinal(config) {
        config.plugins = config.plugins?.flat(Infinity).filter(
            (plugin) =>
                !(
                    plugin &&
                    typeof plugin === "object" &&
                    "name" in plugin &&
                    typeof plugin.name === "string" &&
                    plugin.name.startsWith("vite:legacy")
                )
        );

        config.build = {
            ...config.build,
            target: "es2020",
        };

        return config;
    },
};

export default config;