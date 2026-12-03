import type { Note } from "../types/note";
import type { NoteContextType } from "../context/types";

export function makeNote(id: string, text: string): Note {
    const timestamp = new Date().toISOString();
    return { id, text, archived: false, createdAt: timestamp, updatedAt: timestamp };
}

export function makeNoteContext(overrides: Partial<NoteContextType> = {}): NoteContextType {
    const notes = overrides.notes ?? [];
    return {
        loading: false,
        queryError: false,
        hasLoaded: !overrides.loading && !overrides.queryError,
        refreshing: false,
        retryNotes: async () => {},
        notes,
        activeNotes: notes.filter(note => !note.archived),
        archivedNotes: notes.filter(note => note.archived),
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
