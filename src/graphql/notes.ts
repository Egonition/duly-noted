import { gql } from "@apollo/client";
import type { TypedDocumentNode } from "@apollo/client";

import type {
    GetAllNotesData,
    CreateNoteData,
    CreateNoteVariables,
    UpdateNoteData,
    UpdateNoteVariables,
    DeleteNoteData,
    DeleteNoteVariables,
} from "./types";

export const GET_ALL_NOTES: TypedDocumentNode<
    GetAllNotesData,
    Record<string, never>
> = gql`
    query GetAllNotes {
        notes(includeArchived: true) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

export const CREATE_NOTE: TypedDocumentNode<
    CreateNoteData,
    CreateNoteVariables
> = gql`
    mutation CreateNote($note: CreateNoteInput!) {
        createNote(note: $note) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

export const UPDATE_NOTE: TypedDocumentNode<
    UpdateNoteData,
    UpdateNoteVariables
> = gql`
    mutation UpdateNote($id: ID!, $note: UpdateNoteInput!) {
        updateNote(id: $id, note: $note) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

export const DELETE_NOTE: TypedDocumentNode<
    DeleteNoteData,
    DeleteNoteVariables
> = gql`
    mutation DeleteNote($id: ID!) {
        deleteNote(id: $id) {
            id
        }
    }
`;