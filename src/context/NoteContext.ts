import { createContext } from "react";
import type { NoteContextType } from "./types";

export type { Note, NoteContextType } from "./types";

export const NoteContext = createContext<NoteContextType>({
    notes: [],
    selectedNoteId: null,
    selectedNoteText: "",
    isNewNote: false,
    setSelectedNote: () => {},
    clearNote: () => {},
    addNote: () => {},
    updateNote: () => {},
    deleteNote: () => {},
    archiveNote: () => {},
    deletePermanently: () => {},
    shareNote: () => {},
    shareAllNotes: () => {},
});