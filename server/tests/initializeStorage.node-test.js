import { test } from "node:test";
import assert from "node:assert/strict";
import {
    mkdtemp,
    readFile,
    writeFile,
    mkdir,
    rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { initializeStorage } from "../storage/initializeStorage.js";

async function setup(t) {
    const directory = await mkdtemp(
        join(tmpdir(), "duly-noted-init-")
    );

    t.after(async () => {
        await rm(directory, {
            recursive: true,
            force: true,
        });
    });

    const dataDirectory = pathToFileURL(
        join(directory, "data") + sep
    );

    return {
        dataDirectory,
        notesFile: new URL("notes.json", dataDirectory),
    };
}

test("creates missing storage directory and file", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);

    await initializeStorage(dataDirectory);

    const contents = await readFile(notesFile, "utf-8");

    assert.deepEqual(JSON.parse(contents), []);
});

test("preserves existing note storage", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);

    await mkdir(dataDirectory, { recursive: true });

    const original = JSON.stringify([
        {
            id: "note-1",
            text: "Existing note",
            archived: false,
            createdAt: "2026-12-01T12:00:00.000Z",
        },
    ]);

    await writeFile(notesFile, original, "utf-8");

    await initializeStorage(dataDirectory);

    assert.equal(
        await readFile(notesFile, "utf-8"),
        original
    );
});

test("supports repeated initialization", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);

    await initializeStorage(dataDirectory);

    const before = await readFile(notesFile, "utf-8");

    await initializeStorage(dataDirectory);

    assert.equal(
        await readFile(notesFile, "utf-8"),
        before
    );
});

test("rejects corrupted JSON during initialization", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);

    await mkdir(dataDirectory, { recursive: true });
    await writeFile(notesFile, "{invalid json", "utf-8");

    await assert.rejects(
        initializeStorage(dataDirectory),
        /Failed to read note storage/
    );

    assert.equal(
        await readFile(notesFile, "utf-8"),
        "{invalid json"
    );
});

test("rejects invalid note records during initialization", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);

    await mkdir(dataDirectory, { recursive: true });
    await writeFile(notesFile, "[{}]", "utf-8");

    await assert.rejects(
        initializeStorage(dataDirectory),
        /Failed to read note storage/
    );

    assert.equal(
        await readFile(notesFile, "utf-8"),
        "[{}]"
    );
});
