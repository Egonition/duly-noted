import { mkdir, writeFile } from "node:fs/promises";
import { createNoteRepository } from "./noteRepository.js";

const DEFAULT_DATA_DIRECTORY = new URL(
    "../data/",
    import.meta.url
);

export async function initializeStorage(
    dataDirectory = DEFAULT_DATA_DIRECTORY
) {
    const notesFile = new URL("notes.json", dataDirectory);

    await mkdir(dataDirectory, { recursive: true });

    try {
        await writeFile(notesFile, "[]\n", {
            encoding: "utf-8",
            flag: "wx",
        });

        console.log("Note storage initialized.");
    } catch (error) {
        if (error.code !== "EEXIST") {
            throw error;
        }
    }

    const repository = createNoteRepository(dataDirectory);

    await repository.migrateNotes();

    console.log("Note storage validated.");
}
