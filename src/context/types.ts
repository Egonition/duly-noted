export interface Note {
    id: string;
    text: string;
    archived: boolean;
    createdAt: string | Date;
    updatedAt: string | Date;
}

export interface NoteContextType {
    notes: Note[];
    selectedNoteId: string | null;
    selectedNoteText: string;
    isNewNote: boolean;
    setSelectedNote: (id: string, text: string, isNew?: boolean) => void;
    clearNote: () => void;
    addNote: (text: string) => void;
    updateNote: (id: string, text: string) => void;
    deleteNote: (id: string) => void;
    archiveNote: (id: string) => void;
    deletePermanently: (id: string) => void;
    shareNote: (note: Note) => void;
    shareAllNotes: () => void;
}