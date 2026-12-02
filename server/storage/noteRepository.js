import {
    readFile,
    writeFile,
    rename,
    rm,
} from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { validateNotes } from "./validateNotes.js";

const DEFAULT_DATA_DIRECTORY = new URL(
    "../data/",
    import.meta.url
);

export function createNoteRepository(
    dataDirectory = DEFAULT_DATA_DIRECTORY
) {
    const notesFile = new URL("notes.json", dataDirectory);

    let mutationQueue = Promise.resolve();

    async function readNotes() {
        try {
            const data = await readFile(notesFile, "utf-8");
            const notes = JSON.parse(data);

            return validateNotes(notes);
        } catch (error) {
            throw new Error("Failed to read note storage.", {
                cause: error,
            });
        }
    }

    async function writeNotes(notes) {
        validateNotes(notes);

        const temporaryFile = new URL(
            `notes-${randomUUID()}.tmp`,
            dataDirectory
        );

        try {
            await writeFile(
                temporaryFile,
                JSON.stringify(notes, null, 2),
                {
                    encoding: "utf-8",
                    flag: "wx",
                    flush: true,
                }
            );

            await rename(temporaryFile, notesFile);
        } catch (error) {
            try {
                await rm(temporaryFile, { force: true });
            } catch (cleanupError) {
                console.error(
                    "Failed to remove temporary storage file:",
                    cleanupError
                );
            }

            throw new Error("Failed to write note storage.", {
                cause: error,
            });
        }
    }

    function mutateNotes(mutation) {
        const operation = mutationQueue.then(async () => {
            const notes = await readNotes();
            const result = await mutation(notes);

            await writeNotes(notes);

            return result;
        });

        mutationQueue = operation.catch(() => {});

        return operation;
    }

    return {
        readNotes,
        mutateNotes,
    };
}

const repository = createNoteRepository();

export const readNotes = repository.readNotes;
export const mutateNotes = repository.mutateNotes;
