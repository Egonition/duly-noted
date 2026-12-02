import {render, screen, fireEvent} from '@testing-library/react';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import NoteListItem from './NoteListItem';

// Mock React Router's navigation
const navigateMock = vi.fn();

vi.mock('react-router-dom', () => ({
    useNavigate: () => navigateMock,
}));

// Mocks NoteContext state selection
const setSelectedNoteMock = vi.fn();
vi.mock('../context/useNoteContext', () => ({
    useNoteContext: () => ({
        setSelectedNote: setSelectedNoteMock,
    }),
}));

describe('NoteListItem', () => {

    beforeEach(() => {
        navigateMock.mockClear();
        setSelectedNoteMock.mockClear();
    });

    // Render note text
    it("renders the note text", () => {
        render(<NoteListItem id="1" text="This is a test note" updatedAt={new Date().toISOString()} />);
        expect(screen.getByText("This is a test note")).toBeInTheDocument();
    });

    // Render no note text placeholder
    it("renders 'No note text' when text is empty", () => {
        render(<NoteListItem id="1" text="   " updatedAt={new Date().toISOString()} />);
        expect(screen.getByText("No note text")).toBeInTheDocument();
    });

    // Truncate long text
    it("truncates text longer than 200 characters", () => {
        const longText = "a".repeat(250);
        render(<NoteListItem id="1" text={longText} updatedAt={new Date().toISOString()} />);
        expect(screen.getByText(/\.{3}$/)).toBeInTheDocument(); // Ends with "..."
    });

    // Click behavior
    it("calls setSelectedNote and navigates on click", () => {
        render(<NoteListItem id="1" text="Clickable note" updatedAt={new Date().toISOString()} />);
        const item = screen.getByText("Clickable note");
        fireEvent.click(item);

        expect(setSelectedNoteMock).toHaveBeenCalledWith("1", "Clickable note");
        expect(navigateMock).toHaveBeenCalledWith("/tab2/1");
    });

    // Date formatting
    it("formats recent dates as relative time", () => {
        const recentDate = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000); // 2 days ago
        render(<NoteListItem id="1" text="Recent note" updatedAt={recentDate.toISOString()} />);
        expect(screen.getByText("Last updated: 2 days ago")).toBeInTheDocument(); // Ends with "ago"
    });
});
