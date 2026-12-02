import type { Note } from "../types/note";

export type NoteSelection =
    | { mode: "none" }
    | { mode: "create" }
    | { mode: "edit"; noteId: string };

export interface NoteContextType {
    notes: Note[];
    selection: NoteSelection;
    selectedNote: Note | undefined;
    activeNotes: Note[];
    archivedNotes: Note[];
    selectNote: (id: string) => void;
    startNewNote: () => void;
    clearNote: () => void;
    addNote: (text: string) => Promise<void>;
    updateNote: (id: string, text: string) => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    archiveNote: (id: string) => Promise<void>;
    deletePermanently: (id: string) => Promise<void>;
    shareNote: (note: Note) => Promise<void>;
    shareAllNotes: () => Promise<void>;
}
