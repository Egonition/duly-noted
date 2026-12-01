import { mkdir, writeFile } from "node:fs/promises";
import { readNotes } from "./noteRepository.js";

const DATA_DIRECTORY = new URL("../data/", import.meta.url);
const NOTES_FILE = new URL("notes.json", DATA_DIRECTORY);

export async function initializeStorage() {
    await mkdir(DATA_DIRECTORY, { recursive: true });

    try {
        await writeFile(NOTES_FILE, "[]\n", {
            encoding: "utf-8",
            flag: "wx",
        });

        console.log("Note storage initialized.");
    } catch (error) {
        if (error.code !== "EEXIST") {
            throw error;
        }
    }

    await readNotes();

    console.log("Note storage validated.");
}
