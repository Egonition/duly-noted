import type { Note } from "../types/note";
import type { NoteContextType } from "../context/types";

export function makeNote(id: string, text: string): Note {
    const timestamp = new Date().toISOString();
    return { id, text, archived: false, createdAt: timestamp, updatedAt: timestamp };
}

export function makeNoteContext(overrides: Partial<NoteContextType> = {}): NoteContextType {
    const notes = overrides.notes ?? [];
    const selection = overrides.selection ?? { mode: "none" };
    return {
        notes,
        selection,
        selectedNote: selection.mode === "edit" ? notes.find(note => note.id === selection.noteId) : undefined,
        activeNotes: notes.filter(note => !note.archived),
        archivedNotes: notes.filter(note => note.archived),
        selectNote: () => {},
        startNewNote: () => {},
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
