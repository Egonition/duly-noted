export interface GraphQLNote {
    id: string;
    text: string;
    archived: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface GetAllNotesData {
    notes: GraphQLNote[];
}

export interface CreateNoteInput {
    text: string;
    archived?: boolean;
}

export interface CreateNoteData {
    createNote: GraphQLNote;
}

export interface CreateNoteVariables {
    note: CreateNoteInput;
}

export interface UpdateNoteInput {
    text?: string;
    archived?: boolean;
}

export interface UpdateNoteData {
    updateNote: GraphQLNote;
}

export interface UpdateNoteVariables {
    id: string;
    note: UpdateNoteInput;
}

export interface DeleteNoteData {
    deleteNote: {
        id: string;
    };
}

export interface DeleteNoteVariables {
    id: string;
}