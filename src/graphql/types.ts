import type { Note } from "../types/note";

export interface GetAllNotesData {
    notes: Note[];
}

export interface CreateNoteInput {
    text: string;
    archived?: boolean;
}

export interface CreateNoteData {
    createNote: Note;
}

export interface CreateNoteVariables {
    note: CreateNoteInput;
}

export interface UpdateNoteInput {
    text?: string;
    archived?: boolean;
}

export interface UpdateNoteData {
    updateNote: Note;
}

export interface UpdateNoteVariables {
    id: string;
    note: UpdateNoteInput;
}

export interface DeleteNoteData {
    deleteNote: Pick<Note, "id">;
}

export interface DeleteNoteVariables {
    id: string;
}
