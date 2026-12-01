import { readFile, writeFile } from "node:fs/promises";

const NOTES_FILE = new URL("../data/notes.json", import.meta.url);

export async function readNotes() {
    try {
        const data = await readFile(NOTES_FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error loading notes:", error);
        return [];
    }
}

export async function writeNotes(notes) {
    try {
        await writeFile(
            NOTES_FILE,
            JSON.stringify(notes, null, 2),
            "utf-8"
        );
    } catch (error) {
        console.error("Error writing notes:", error);
        return [];
    }
}
