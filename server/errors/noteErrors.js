export class NoteValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "NoteValidationError";
    }
}

export class NoteNotFoundError extends Error {
    constructor() {
        super("Note not found.");
        this.name = "NoteNotFoundError";
    }
}
