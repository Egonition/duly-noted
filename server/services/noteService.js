import cuid from "cuid";

export function createNoteService(repository) {
    async function getNotes(includeArchived = false) {
        const notes = await repository.readNotes();

        if (includeArchived === true) {
            return notes;
        }

        return notes.filter((note) => !note.archived);
    }

    async function getNote(id) {
        const notes = await repository.readNotes();

        return notes.find((note) => note.id === id);
    }

    async function createNote(note) {
        return repository.mutateNotes((notes) => {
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
    }

    async function updateNote(id, note) {
        return repository.mutateNotes((notes) => {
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
    }

    async function deleteNote(id) {
        return repository.mutateNotes((notes) => {
            const index = notes.findIndex(
                (note) => note.id === id
            );

            if (index === -1) {
                throw new Error(`Note with id "${id}" not found`);
            }

            const [deleted] = notes.splice(index, 1);

            return deleted;
        });
    }

    return {
        getNotes,
        getNote,
        createNote,
        updateNote,
        deleteNote,
    };
}
