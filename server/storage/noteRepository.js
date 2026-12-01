import { readFile, writeFile } from "node:fs/promises";
import { validateNotes } from "./validateNotes.js";

const NOTES_FILE = new URL("../data/notes.json", import.meta.url);

export async function readNotes() {
    const data = await readFile(NOTES_FILE, "utf-8");
    const notes = JSON.parse(data);

    return validateNotes(notes);
}

export async function writeNotes(notes) {
    validateNotes(notes);

    await writeFile(
        NOTES_FILE,
        JSON.stringify(notes, null, 2),
        "utf-8"
    );
}
