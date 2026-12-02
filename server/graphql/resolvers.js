import {
    readNotes,
    mutateNotes,
} from "../storage/noteRepository.js";
import { createNoteService } from "../services/noteService.js";

export function createResolvers(repository) {
    const noteService = createNoteService(repository);

    const updateNote = (_, { id, note }) => noteService.updateNote(id, note);
    const deleteNote = (_, { id }) => noteService.deleteNote(id);

    return {
        Query: {
            note: (_, { id }) => {
                return noteService.getNote(id);
            },

            notes: (_, { includeArchived }) => {
                return noteService.getNotes(includeArchived);
            },
        },

        Mutation: {
            createNote: (_, { note }) => {
                return noteService.createNote(note);
            },

            updateNote,
            deleteNote,

            // Temporary compatibility for the existing frontend.
            updatedNote: updateNote,
            deletedNote: deleteNote,
        },
    };
}

export default createResolvers({
    readNotes,
    mutateNotes,
});
