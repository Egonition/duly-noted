import type { Note } from "../types/note";

export interface NoteContextType {
    notes: Note[];
    selectedNoteId: string | null;
    selectedNoteText: string;
    isNewNote: boolean;
    setSelectedNote: (id: string, text: string, isNew?: boolean) => void;
    clearNote: () => void;
    addNote: (text: string) => Promise<void>;
    updateNote: (id: string, text: string) => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    archiveNote: (id: string) => Promise<void>;
    deletePermanently: (id: string) => Promise<void>;
    shareNote: (note: Note) => Promise<void>;
    shareAllNotes: () => Promise<void>;
}
