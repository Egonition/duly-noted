import {
    readNotes,
    mutateNotes,
} from "../storage/noteRepository.js";
import { createNoteService } from "../services/noteService.js";

export function createResolvers(repository) {
    const noteService = createNoteService(repository);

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

            updatedNote: (_, { id, note }) => {
                return noteService.updateNote(id, note);
            },

            deletedNote: (_, { id }) => {
                return noteService.deleteNote(id);
            },
        },
    };
}

export default createResolvers({
    readNotes,
    mutateNotes,
});
