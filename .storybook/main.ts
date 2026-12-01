import type { StorybookConfig } from "@storybook/react-vite";
import type { PluginOption } from "vite";

function removeLegacyPlugins(plugins: PluginOption[]): PluginOption[] {
    const result: PluginOption[] = [];

    for (const plugin of plugins) {
        if (Array.isArray(plugin)) {
            result.push(...removeLegacyPlugins(plugin));
        } else if (!(plugin && typeof plugin === "object" &&
            "name" in plugin && typeof plugin.name === "string" &&
            plugin.name.startsWith("vite:legacy"))) {
            result.push(plugin);
        }
    }

    return result;
}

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
        if (config.plugins) {
            config.plugins = removeLegacyPlugins(config.plugins);
        }

        config.build = {
            ...config.build,
            target: "es2020",
        };

        return config;
    },
};

export default config;