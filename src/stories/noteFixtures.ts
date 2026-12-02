import type { Note } from "../types/note";
import type { NoteContextType } from "../context/types";

export function makeNote(id: string, text: string): Note {
    const timestamp = new Date().toISOString();
    return { id, text, archived: false, createdAt: timestamp, updatedAt: timestamp };
}

export function makeNoteContext(overrides: Partial<NoteContextType> = {}): NoteContextType {
    return {
        notes: [],
        selectedNoteId: null,
        selectedNoteText: "",
        isNewNote: false,
        setSelectedNote: () => {},
        clearNote: () => {},
        addNote: async () => {},
        updateNote: async () => {},
        deleteNote: async () => {},
        archiveNote: async () => {},
        deletePermanently: async () => {},
        shareNote: async () => {},
        shareAllNotes: async () => {},
        ...overrides,
    };
}
