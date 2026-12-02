import cuid from "cuid";
import {
    readNotes,
    mutateNotes,
} from "../storage/noteRepository.js";

export function createResolvers(repository) {
    return {
        Mutation: {
            createNote: async (_, args) => {
                return repository.mutateNotes((notes) => {
                    const { note } = args;
                    const newNote = { ...note };

                    if (!newNote.id) {
                        newNote.id = cuid();
                    }

                    if (!newNote.createdAt) {
                        newNote.createdAt = new Date().toISOString();
                    }

                    if (typeof newNote.archived !== "boolean") {
                        newNote.archived = false;
                    }

                    notes.push(newNote);

                    return newNote;
                });
            },

            updatedNote: async (_, args) => {
                return repository.mutateNotes((notes) => {
                    const { id, note } = args;

                    const index = notes.findIndex(
                        (existingNote) => existingNote.id === id
                    );

                    if (index === -1) {
                        throw new Error(`Note with id "${id}" not found`);
                    }

                    const updated = { ...notes[index] };

                    if (typeof note.archived === "boolean") {
                        updated.archived = note.archived;
                    }

                    if (typeof note.text === "string") {
                        updated.text = note.text;
                    }

                    updated.createdAt = new Date().toISOString();

                    notes[index] = updated;

                    return updated;
                });
            },

            deletedNote: async (_, args) => {
                return repository.mutateNotes((notes) => {
                    const { id } = args;

                    const index = notes.findIndex(
                        (note) => note.id === id
                    );

                    if (index === -1) {
                        throw new Error(`Note with id "${id}" not found`);
                    }

                    const [deleted] = notes.splice(index, 1);

                    return deleted;
                });
            },
        },

        Query: {
            note: async (_, args) => {
                const notes = await repository.readNotes();

                return notes.find((note) => note.id === args.id);
            },

            notes: async (_, args) => {
                const notes = await repository.readNotes();
                const { includeArchived } = args || {};

                if (includeArchived === true) {
                    return notes;
                }

                return notes.filter((note) => !note.archived);
            },
        },
    };
}

export default createResolvers({
    readNotes,
    mutateNotes,
});
