import cuid from "cuid";
import fs from "node:fs/promises";

const NOTES_FILE = new URL("../data/notes.json", import.meta.url);

async function readNotes() {
    try {
        const data = await fs.readFile(NOTES_FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error loading notes:", error);
        return [];
    }
}

async function writeNotes(notes) {
    try {
        await fs.writeFile(NOTES_FILE, JSON.stringify(notes, null, 2), "utf-8");
    } catch (error) {
        console.error("Error writing notes:", error);
        return [];
    }
}

export default {
    Mutation: {
        // ----------------
        // CREATE NOTE
        // ----------------
        createNote: async (_, args) =>{
            const notes = await readNotes();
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

            notes.push(newNote);
            await writeNotes(notes);

            return newNote;
        },

        // ----------------
        // UPDATE NOTE
        // ----------------
        updatedNote: async (_, args) => {
            const { id, note } = args;
            const notes = await readNotes();

            // Find the note
            const index = notes.findIndex((n) => n.id === id);
            if (index === -1) {
                throw new Error(`Note with id "${id}" not found`);
            }

            const updated = { ...notes[index] };

            // Update the archived status if boolean
            if (typeof note.archived === "boolean") {
                updated.archived = note.archived;
            }

            // Update the text if string
            if (typeof note.text === "string") {
                updated.text = note.text;
            }

            // Update the updatedAt timestamp
            const now = new Date();
            updated.createdAt = now.toISOString();

            notes[index] = updated;
            await writeNotes(notes);

            return updated;
        },

        // ----------------
        // DELETE NOTE
        // ----------------
        deletedNote: async (_, args) => {
            const { id } = args;
            const notes = await readNotes();

            const index = notes.findIndex((n) => n.id === id);
            if (index === -1) {
                throw new Error(`Note with id "${id}" not found`);
            }

            const deleted = notes[index];

            // Remove the note from the array
            notes.splice(index, 1);

            await writeNotes(notes);

            return deleted;
        }
    },

    Query: {
        // ----------------
        // GET SINGLE NOTE
        // ----------------
        note: async (_, args) => {
            const notes = await readNotes();
            return notes.find((note) => note.id === args.id);
        },

        // ----------------
        // GET NOTES
        // ----------------
        notes: async (_, args) => {
            const notes = await readNotes();
            const { includeArchived } = args || {};

            if (includeArchived === true) {
                return notes;
            } else {
                return notes.filter(note => !note.archived);
            }
        }
    }
};