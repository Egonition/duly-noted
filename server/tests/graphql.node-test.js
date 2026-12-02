import { test } from "node:test";
import assert from "node:assert/strict";
import {
    mkdtemp,
    readFile,
    writeFile,
    rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { ApolloServer } from "@apollo/server";
import { createResolvers } from "../graphql/resolvers.js";
import { createNoteRepository } from "../storage/noteRepository.js";
import { initializeStorage } from "../storage/initializeStorage.js";

const typeDefs = await readFile(
    new URL("../graphql/schema.graphql", import.meta.url),
    "utf-8"
);

const GET_NOTES = `
    query GetNotes($includeArchived: Boolean) {
        notes(includeArchived: $includeArchived) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

const GET_NOTE = `
    query GetNote($id: ID!) {
        note(id: $id) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

const CREATE_NOTE = `
    mutation CreateNote($note: CreateNoteInput!) {
        createNote(note: $note) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

const UPDATE_NOTE = `
    mutation UpdateNote($id: ID!, $note: UpdateNoteInput!) {
        updateNote(id: $id, note: $note) {
            id
            text
            archived
            createdAt
            updatedAt
        }
    }
`;

const DELETE_NOTE = `
    mutation DeleteNote($id: ID!) {
        deleteNote(id: $id) {
            id
        }
    }
`;

async function setup(t) {
    const directory = await mkdtemp(
        join(tmpdir(), "duly-noted-graphql-")
    );

    const dataDirectory = pathToFileURL(directory + sep);

    let server;

    t.after(async () => {
        try {
            if (server) {
                await server.stop();
            }
        } finally {
            await rm(directory, {
                recursive: true,
                force: true,
            });
        }
    });

    await initializeStorage(dataDirectory);

    const repository = createNoteRepository(dataDirectory);

    server = new ApolloServer({
        typeDefs,
        resolvers: createResolvers(repository),
        includeStacktraceInErrorResponses: false,
    });

    await server.start();

    return {
        server,
        repository,
        notesFile: new URL("notes.json", dataDirectory),
    };
}

async function execute(server, query, variables = {}) {
    const response = await server.executeOperation({
        query,
        variables,
    });

    assert.equal(response.body.kind, "single");

    return response.body.singleResult;
}

async function executeSuccessfully(
    server,
    query,
    variables = {}
) {
    const result = await execute(server, query, variables);

    assert.equal(
        result.errors,
        undefined,
        JSON.stringify(result.errors)
    );

    return result.data;
}

async function createNote(server, text = "Test note") {
    const data = await executeSuccessfully(
        server,
        CREATE_NOTE,
        {
            note: { text },
        }
    );

    return data.createNote;
}

test("retrieves an empty note collection", async (t) => {
    const { server } = await setup(t);

    const data = await executeSuccessfully(
        server,
        GET_NOTES
    );

    assert.equal(data.notes.length, 0);
});

test("creates a note with generated properties", async (t) => {
    const { server, repository } = await setup(t);

    const note = await createNote(server);

    assert.ok(note.id);
    assert.equal(note.text, "Test note");
    assert.equal(note.archived, false);
    assert.ok(Number.isFinite(Date.parse(note.createdAt)));
    assert.equal(note.updatedAt, note.createdAt);

    const storedNotes = await repository.readNotes();

    assert.equal(storedNotes.length, 1);
    assert.equal(storedNotes[0].id, note.id);
    assert.equal(storedNotes[0].text, note.text);
    assert.equal(storedNotes[0].updatedAt, note.updatedAt);
});

test("retrieves an existing note collection", async (t) => {
    const { server } = await setup(t);

    await createNote(server, "First note");
    await createNote(server, "Second note");

    const data = await executeSuccessfully(
        server,
        GET_NOTES
    );

    assert.equal(data.notes.length, 2);
    assert.equal(data.notes[0].text, "First note");
    assert.equal(data.notes[1].text, "Second note");
});

test("retrieves an individual note by ID", async (t) => {
    const { server } = await setup(t);
    const note = await createNote(server);

    const data = await executeSuccessfully(
        server,
        GET_NOTE,
        { id: note.id }
    );

    assert.equal(data.note.id, note.id);
    assert.equal(data.note.text, note.text);
});

test("updates an existing note", async (t) => {
    const { server, repository } = await setup(t);
    const note = await createNote(server);

    const data = await executeSuccessfully(
        server,
        UPDATE_NOTE,
        {
            id: note.id,
            note: { text: "Updated note" },
        }
    );

    assert.equal(data.updateNote.id, note.id);
    assert.equal(data.updateNote.text, "Updated note");

    const storedNotes = await repository.readNotes();

    assert.equal(storedNotes[0].text, "Updated note");
    assert.equal(storedNotes[0].createdAt, note.createdAt);
    assert.equal(data.updateNote.createdAt, note.createdAt);
    assert.equal(data.updateNote.updatedAt, storedNotes[0].updatedAt);
    assert.ok(Date.parse(storedNotes[0].updatedAt) >= Date.parse(note.createdAt));
});

test("archives an existing note", async (t) => {
    const { server, repository } = await setup(t);
    const note = await createNote(server);

    const data = await executeSuccessfully(
        server,
        UPDATE_NOTE,
        {
            id: note.id,
            note: { archived: true },
        }
    );

    assert.equal(data.updateNote.archived, true);

    const storedNotes = await repository.readNotes();

    assert.equal(storedNotes[0].archived, true);
});

test("excludes archived notes by default", async (t) => {
    const { server } = await setup(t);

    const active = await createNote(server, "Active");
    const archived = await createNote(server, "Archived");

    await executeSuccessfully(server, UPDATE_NOTE, {
        id: archived.id,
        note: { archived: true },
    });

    const data = await executeSuccessfully(
        server,
        GET_NOTES
    );

    assert.equal(data.notes.length, 1);
    assert.equal(data.notes[0].id, active.id);
});

test("includes archived notes when requested", async (t) => {
    const { server } = await setup(t);

    await createNote(server, "Active");
    const archived = await createNote(server, "Archived");

    await executeSuccessfully(server, UPDATE_NOTE, {
        id: archived.id,
        note: { archived: true },
    });

    const data = await executeSuccessfully(
        server,
        GET_NOTES,
        { includeArchived: true }
    );

    assert.equal(data.notes.length, 2);

    assert.equal(
        data.notes.find((note) => note.id === archived.id).archived,
        true
    );
});

test("permanently deletes a note", async (t) => {
    const { server, repository } = await setup(t);
    const note = await createNote(server);

    const data = await executeSuccessfully(
        server,
        DELETE_NOTE,
        { id: note.id }
    );

    assert.equal(data.deleteNote.id, note.id);
    assert.deepEqual(await repository.readNotes(), []);
});

test("rejects updates to nonexistent notes", async (t) => {
    const { server } = await setup(t);

    const result = await execute(server, UPDATE_NOTE, {
        id: "missing-note",
        note: { text: "Updated note" },
    });

    assert.match(
        result.errors?.[0]?.message ?? "",
        /not found/
    );
});

test("rejects deletion of nonexistent notes", async (t) => {
    const { server } = await setup(t);

    const result = await execute(server, DELETE_NOTE, {
        id: "missing-note",
    });

    assert.match(
        result.errors?.[0]?.message ?? "",
        /not found/
    );
});

test("returns null for a missing note", async (t) => {
    const { server } = await setup(t);
    const data = await executeSuccessfully(server, GET_NOTE, {
        id: "missing-note",
    });
    assert.equal(data.note, null);
});

test("rejects invalid GraphQL input", async (t) => {
    const { server, repository } = await setup(t);

    const result = await execute(server, CREATE_NOTE, {
        note: { text: 123 },
    });

    assert.ok(result.errors?.length);

    assert.equal(
        result.errors[0].extensions.code,
        "BAD_USER_INPUT"
    );

    assert.deepEqual(await repository.readNotes(), []);
});

test("preserves concurrent GraphQL mutations", async (t) => {
    const { server, repository } = await setup(t);

    const results = await Promise.all(
        Array.from(
            { length: 20 },
            (_, index) => createNote(server, `Note ${index}`)
        )
    );

    const storedNotes = await repository.readNotes();

    assert.equal(results.length, 20);
    assert.equal(storedNotes.length, 20);

    assert.equal(
        new Set(storedNotes.map((note) => note.id)).size,
        20
    );

    assert.deepEqual(
        new Set(storedNotes.map((note) => note.id)),
        new Set(results.map((note) => note.id))
    );
});

test("reports storage failures without overwriting data", async (t) => {
    const { server, notesFile } = await setup(t);

    await writeFile(notesFile, "{invalid json", "utf-8");

    const queryResult = await execute(server, GET_NOTES);

    assert.match(
        queryResult.errors?.[0]?.message ?? "",
        /Failed to read note storage/
    );

    const mutationResult = await execute(
        server,
        CREATE_NOTE,
        {
            note: { text: "Should not be saved" },
        }
    );

    assert.match(
        mutationResult.errors?.[0]?.message ?? "",
        /Failed to read note storage/
    );

    assert.equal(
        await readFile(notesFile, "utf-8"),
        "{invalid json"
    );
});


test("requires creation text", async (t) => {
    const { server, repository } = await setup(t);
    for (const note of [{}, { text: null }]) {
        const result = await execute(server, CREATE_NOTE, { note });
        assert.equal(result.errors?.[0]?.extensions.code, "BAD_USER_INPUT");
    }
    assert.deepEqual(await repository.readNotes(), []);
});

test("rejects server-managed creation fields", async (t) => {
    const { server, repository } = await setup(t);
    for (const field of ["id", "createdAt", "updatedAt"]) {
        const result = await execute(server, CREATE_NOTE, {
            note: { text: "Test note", [field]: "client-value" },
        });
        assert.equal(result.errors?.[0]?.extensions.code, "BAD_USER_INPUT");
    }
    assert.deepEqual(await repository.readNotes(), []);
});

test("supports explicitly archived creation", async (t) => {
    const { server } = await setup(t);
    const data = await executeSuccessfully(server, CREATE_NOTE, {
        note: { text: "Archived note", archived: true },
    });
    assert.equal(data.createNote.archived, true);
});

test("supports legacy update and delete mutations", async (t) => {
    const { server, repository } = await setup(t);
    const note = await createNote(server);
    const updated = await executeSuccessfully(server, `
        mutation LegacyUpdate($id: ID!, $note: UpdateNoteInput!) {
            updatedNote(id: $id, note: $note) {
                id text archived createdAt
            }
        }
    `, { id: note.id, note: { text: "Legacy update" } });
    assert.equal(updated.updatedNote.id, note.id);
    assert.equal(updated.updatedNote.text, "Legacy update");
    const deleted = await executeSuccessfully(server, `
        mutation LegacyDelete($id: ID!) {
            deletedNote(id: $id) { id }
        }
    `, { id: note.id });
    assert.equal(deleted.deletedNote.id, note.id);
    assert.deepEqual(await repository.readNotes(), []);
});

test("marks legacy mutations as deprecated", async (t) => {
    const { server } = await setup(t);
    const data = await executeSuccessfully(server, `
        {
            __type(name: "Mutation") {
                fields(includeDeprecated: true) {
                    name isDeprecated deprecationReason
                }
            }
        }
    `);
    const fields = new Map(data.__type.fields.map((field) => [field.name, field]));
    for (const [legacy, current] of [["updatedNote", "updateNote"], ["deletedNote", "deleteNote"]]) {
        assert.equal(fields.get(legacy).isDeprecated, true);
        assert.ok(fields.get(legacy).deprecationReason.includes(current));
        assert.equal(fields.get(current).isDeprecated, false);
    }
});
