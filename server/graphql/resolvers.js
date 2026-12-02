import {
    readNotes,
    mutateNotes,
} from "../storage/noteRepository.js";
import { createNoteService } from "../services/noteService.js";

import { withGraphQLErrors } from "./graphqlErrors.js";

export function createResolvers(repository) {
    const noteService = createNoteService(repository);

    const updateNote = withGraphQLErrors((_, { id, note }) => noteService.updateNote(id, note));
    const deleteNote = withGraphQLErrors((_, { id }) => noteService.deleteNote(id));

    return {
        Query: {
            note: withGraphQLErrors((_, { id }) => {
                return noteService.getNote(id);
            }),

            notes: withGraphQLErrors((_, { includeArchived }) => {
                return noteService.getNotes(includeArchived);
            }),
        },

        Mutation: {
            createNote: withGraphQLErrors((_, { note }) => {
                return noteService.createNote(note);
            }),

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
