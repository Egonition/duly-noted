import cuid from "cuid";

const savedNotes = [];

export default {
    Mutation: {
        createNote(_, args){
            const { note } = args;
            const newNote = { ...note };

            if (!newNote.id) {
                newNote.id = cuid();
            }

            if (!newNote.createdAt) {
                const now = new Date();
                newNote.createdAt = now.toISOString();
            }

            if(typeof newNote.archived !== "boolean") {
                newNote.archived = false;
            }

            savedNotes.push(newNote);

            return newNote;
        },

        updatedNote(_, args) {
            const { id, note } = args;

            // Find the note
            const found = savedNotes.find((n) => n.id === id);
            if (!found) {
                throw new Error(`Note with id "${id}" not found`);
            }

            // Update the archived status if boolean
            if (typeof note.archived === "boolean") {
                found.archived = note.archived;
            }

            // Update the text if string
            if (typeof note.text === "string") {
                found.text = note.text;
            }

            return found;
        },

        deletedNote(_, args) {
            const { id } = args;

            const index = savedNotes.findIndex((n) => n.id === id);
            if (index === -1) {
                throw new Error(`Note with id "${id}" not found`);
            }

            const deleted = savedNotes[index];

            // Remove the note from the array
            savedNotes.splice(index, 1);

            return deleted;
        }
    },

    Query: {
        note(_, args) {
            return savedNotes.find((note) => note.id === args.id);
        },

        notes(_, args) {
            const { includeArchived } = args || {};

            if (includeArchived === true) {
                return savedNotes;
            } else {
                return savedNotes.filter(note => !note.archived);
            }
        }
    }
};