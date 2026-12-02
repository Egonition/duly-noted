export function validateNotes(notes) {
    if (!Array.isArray(notes)) {
        throw new Error("Note storage must contain an array.");
    }

    const ids = new Set();

    for (const [index, note] of notes.entries()) {
        if (
            note === null ||
            typeof note !== "object" ||
            Array.isArray(note)
        ) {
            throw new Error(`Invalid note at index ${index}.`);
        }

        if (typeof note.id !== "string" || !note.id.trim()) {
            throw new Error(`Invalid note ID at index ${index}.`);
        }

        if (ids.has(note.id)) {
            throw new Error(`Duplicate note ID at index ${index}.`);
        }

        if (typeof note.text !== "string") {
            throw new Error(`Invalid note text at index ${index}.`);
        }

        if (typeof note.archived !== "boolean") {
            throw new Error(`Invalid archived status at index ${index}.`);
        }

        if (
            typeof note.createdAt !== "string" ||
            !Number.isFinite(Date.parse(note.createdAt))
        ) {
            throw new Error(`Invalid timestamp at index ${index}.`);
        }

        if (
            typeof note.updatedAt !== "string" ||
            !Number.isFinite(Date.parse(note.updatedAt)) ||
            Date.parse(note.updatedAt) < Date.parse(note.createdAt)
        ) {
            throw new Error(`Invalid modification timestamp at index ${index}.`);
        }

        ids.add(note.id);
    }

    return notes;
}
