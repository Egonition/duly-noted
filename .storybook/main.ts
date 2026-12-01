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
        config.build = {
            ...config.build,
            target: "es2020",
        };

        return config;
    },
};

export default config;