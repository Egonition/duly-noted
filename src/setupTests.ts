import "@testing-library/jest-dom/vitest";
import "./i18next";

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