import "@testing-library/jest-dom/vitest";
import "./i18next";

// Disable constructable stylesheets in the test environment
// to avoid Stencil compatibility issues with jsdom.
if (typeof CSSStyleSheet !== "undefined") {
    Object.defineProperty(CSSStyleSheet.prototype, "replaceSync", {
        configurable: true,
        writable: true,
        value: undefined,
    });
}

// Mock matchMedia
window.matchMedia = window.matchMedia || function (query: string) {
    return {
        matches: false,
        media: query,
        onchange: null,
        addListener: function () {},
        removeListener: function () {},
        addEventListener: function () {},
        removeEventListener: function () {},
        dispatchEvent: function () {
            return true;
        },
    };
};