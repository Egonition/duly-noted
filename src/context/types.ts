import type { Note } from "../types/note";

export interface NoteContextType {
    loading: boolean;
    queryError: boolean;
    notes: Note[];
    activeNotes: Note[];
    archivedNotes: Note[];
    addNote: (text: string) => Promise<void>;
    updateNote: (id: string, text: string) => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    archiveNote: (id: string) => Promise<void>;
    deletePermanently: (id: string) => Promise<void>;
    shareNote: (note: Note) => Promise<void>;
    shareAllNotes: () => Promise<void>;
}
