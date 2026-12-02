import { test } from "node:test";
import assert from "node:assert/strict";
import {
    mkdtemp,
    writeFile,
    readFile,
    readdir,
    rm,
    mkdir,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { createNoteRepository } from "../storage/noteRepository.js";

function createNote(id = "note-1") {
    return {
        id,
        text: `Test note ${id}`,
        archived: false,
        createdAt: "2026-12-01T12:00:00.000Z",
        updatedAt: "2026-12-01T12:00:00.000Z",
    };
}

async function setup(t, initialNotes = []) {
    const directory = await mkdtemp(
        join(tmpdir(), "duly-noted-")
    );

    t.after(async () => {
        await rm(directory, {
            recursive: true,
            force: true,
        });
    });

    const dataDirectory = pathToFileURL(directory + sep);
    const notesFile = new URL("notes.json", dataDirectory);

    await writeFile(
        notesFile,
        JSON.stringify(initialNotes),
        "utf-8"
    );

    return {
        directory,
        dataDirectory,
        notesFile,
        repository: createNoteRepository(dataDirectory),
    };
}

test("reads an empty note collection", async (t) => {
    const { repository } = await setup(t);

    assert.deepEqual(await repository.readNotes(), []);
});

test("reads existing notes", async (t) => {
    const notes = [createNote()];
    const { repository } = await setup(t, notes);

    assert.deepEqual(await repository.readNotes(), notes);
});

test("persists a newly created note", async (t) => {
    const { repository } = await setup(t);
    const note = createNote();

    const result = await repository.mutateNotes((notes) => {
        notes.push(note);
        return note;
    });

    assert.deepEqual(result, note);
    assert.deepEqual(await repository.readNotes(), [note]);
});

test("persists note updates", async (t) => {
    const { repository } = await setup(t, [createNote()]);

    await repository.mutateNotes((notes) => {
        notes[0].text = "Updated note";
        notes[0].archived = true;
    });

    const notes = await repository.readNotes();

    assert.equal(notes[0].text, "Updated note");
    assert.equal(notes[0].archived, true);
});

test("persists note deletions", async (t) => {
    const { repository } = await setup(t, [createNote()]);

    await repository.mutateNotes((notes) => {
        notes.splice(0, 1);
    });

    assert.deepEqual(await repository.readNotes(), []);
});

test("preserves notes across repository instances", async (t) => {
    const { repository, dataDirectory } = await setup(t);
    const note = createNote();

    await repository.mutateNotes((notes) => {
        notes.push(note);
    });

    const newRepository = createNoteRepository(dataDirectory);

    assert.deepEqual(await newRepository.readNotes(), [note]);
});

test("rejects corrupted JSON storage", async (t) => {
    const { repository, notesFile } = await setup(t);

    await writeFile(notesFile, "{invalid json", "utf-8");

    await assert.rejects(
        repository.readNotes(),
        /Failed to read note storage/
    );

    assert.equal(
        await readFile(notesFile, "utf-8"),
        "{invalid json"
    );
});

test("rejects missing storage files", async (t) => {
    const { repository, notesFile } = await setup(t);

    await rm(notesFile);

    await assert.rejects(
        repository.readNotes(),
        /Failed to read note storage/
    );
});

test("rejects invalid mutations without changing storage", async (t) => {
    const original = [createNote()];
    const { repository, notesFile } = await setup(t, original);
    const before = await readFile(notesFile, "utf-8");

    await assert.rejects(
        repository.mutateNotes((notes) => {
            notes.push(createNote());
        }),
        /Duplicate note ID/
    );

    assert.deepEqual(await repository.readNotes(), original);
    assert.equal(await readFile(notesFile, "utf-8"), before);
});

test("preserves all concurrent mutations", async (t) => {
    const { repository } = await setup(t);

    const mutations = Array.from(
        { length: 20 },
        (_, index) =>
            repository.mutateNotes((notes) => {
                notes.push(createNote(`note-${index}`));
            })
    );

    await Promise.all(mutations);

    const notes = await repository.readNotes();

    assert.equal(notes.length, 20);
    assert.equal(new Set(notes.map((note) => note.id)).size, 20);

    for (let index = 0; index < 20; index++) {
        assert.equal(notes[index].id, `note-${index}`);
    }
});

test("recovers the mutation queue after a failed operation", async (t) => {
    const { repository } = await setup(t);

    const failed = repository.mutateNotes((notes) => {
        notes.push(createNote("discarded"));
        throw new Error("Intentional failure");
    });

    const successful = repository.mutateNotes((notes) => {
        notes.push(createNote("successful"));
    });

    await assert.rejects(failed, /Intentional failure/);
    await successful;

    assert.deepEqual(
        await repository.readNotes(),
        [createNote("successful")]
    );
});

test("removes temporary files after successful writes", async (t) => {
    const { repository, directory } = await setup(t);

    await repository.mutateNotes((notes) => {
        notes.push(createNote());
    });

    assert.deepEqual(await readdir(directory), ["notes.json"]);
});

test("cleans up temporary files after a failed replacement", async (t) => {
    const { repository, directory, notesFile } = await setup(t);

    await assert.rejects(
        repository.mutateNotes(async (notes) => {
            notes.push(createNote());

            // Force the final rename to fail.
            await rm(notesFile);
            await mkdir(notesFile);
        }),
        /Failed to write note storage/
    );

    assert.deepEqual(await readdir(directory), ["notes.json"]);
});
