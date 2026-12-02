import { test } from "node:test";
import assert from "node:assert/strict";
import { validateNotes } from "../storage/validateNotes.js";

function createNote(overrides = {}) {
    return {
        id: "note-1",
        text: "Test note",
        archived: false,
        createdAt: "2026-12-01T12:00:00.000Z",
        ...overrides,
    };
}

test("accepts an empty note collection", () => {
    assert.deepEqual(validateNotes([]), []);
});

test("accepts a valid note collection", () => {
    const notes = [createNote()];

    assert.deepEqual(validateNotes(notes), notes);
});

test("rejects non-array storage", () => {
    assert.throws(
        () => validateNotes({}),
        /Note storage must contain an array/
    );
});

test("rejects invalid note records", () => {
    assert.throws(
        () => validateNotes([null]),
        /Invalid note at index 0/
    );
});

test("rejects invalid note IDs", () => {
    assert.throws(
        () => validateNotes([createNote({ id: "" })]),
        /Invalid note ID/
    );
});

test("rejects duplicate note IDs", () => {
    assert.throws(
        () => validateNotes([createNote(), createNote()]),
        /Duplicate note ID/
    );
});

test("rejects invalid note text", () => {
    assert.throws(
        () => validateNotes([createNote({ text: 123 })]),
        /Invalid note text/
    );
});

test("rejects invalid archived status", () => {
    assert.throws(
        () => validateNotes([createNote({ archived: "false" })]),
        /Invalid archived status/
    );
});

test("rejects invalid timestamps", () => {
    assert.throws(
        () => validateNotes([createNote({ createdAt: "invalid" })]),
        /Invalid timestamp/
    );
});
