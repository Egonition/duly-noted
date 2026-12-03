export const routes = {
    notes: '/notes',
    newNote: '/editor/new',
    editNotePattern: '/editor/:id',
    archived: '/archived',
    editNote: (id: string) => `/editor/${encodeURIComponent(id)}`,
} as const;
