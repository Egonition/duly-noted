import { gql } from "@apollo/client";

// ---------------------------------------------
// GET ALL NOTES
// ---------------------------------------------
export const GET_ALL_NOTES = gql`
  query GetAllNotes {
    notes(includeArchived: true) {
      id
      text
      archived
      createdAt
    }
  }
`;

// ---------------------------------------------
// CREATE NOTE
// ---------------------------------------------
export const CREATE_NOTE = gql`
  mutation CreateNote($note: CreateNoteInput!) {
    createNote(note: $note) {
      id
      text
      archived
      createdAt
    }
  }
`;

// ---------------------------------------------
// UPDATE NOTE
// ---------------------------------------------
export const UPDATE_NOTE = gql`
  mutation UpdateNote($id: ID!, $note: UpdateNoteInput!) {
    updatedNote(id: $id, note: $note) {
      id
      text
      archived
      createdAt
    }
  }
`;

// ---------------------------------------------
// DELETE NOTE
// ---------------------------------------------
export const DELETE_NOTE = gql`
  mutation DeleteNote($id: ID!) {
    deletedNote(id: $id) {
      id
    }
  }
`;
