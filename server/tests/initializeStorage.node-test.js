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
            updatedAt: "2026-12-01T12:00:00.000Z",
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

test("migrates legacy notes and preserves migrated notes on restart", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);
    await mkdir(dataDirectory, { recursive: true });
    const legacy = { id: "legacy", text: "# Note", archived: true, createdAt: "2026-01-01T00:00:00.000Z" };
    const current = { ...legacy, id: "current", updatedAt: "2026-02-01T00:00:00.000Z" };
    await writeFile(notesFile, JSON.stringify([legacy, current]));
    await initializeStorage(dataDirectory);
    const migrated = await readFile(notesFile, "utf-8");
    assert.deepEqual(JSON.parse(migrated), [{ ...legacy, updatedAt: legacy.createdAt }, current]);
    await initializeStorage(dataDirectory);
    assert.equal(await readFile(notesFile, "utf-8"), migrated);
});

test("rejects invalid mixed storage without partial migration", async (t) => {
    const { dataDirectory, notesFile } = await setup(t);
    await mkdir(dataDirectory, { recursive: true });
    const legacy = { id: "legacy", text: "Note", archived: false, createdAt: "2026-01-01T00:00:00.000Z" };
    const original = JSON.stringify([legacy, { ...legacy, id: "invalid", updatedAt: null }]);
    await writeFile(notesFile, original);
    await assert.rejects(initializeStorage(dataDirectory), /Failed to read note storage/);
    assert.equal(await readFile(notesFile, "utf-8"), original);
});
