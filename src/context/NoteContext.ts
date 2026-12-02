import { createContext } from "react";
import type { NoteContextType } from "./types";

export type { Note } from "../types/note";
export type { NoteContextType } from "./types";

export const NoteContext = createContext<NoteContextType>({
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
});
