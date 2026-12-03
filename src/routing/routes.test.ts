import { describe, expect, it } from 'vitest';
import { routes } from './routes';

describe('routes', () => {
    it('defines canonical paths', () => {
        expect(routes.notes).toBe('/notes');
        expect(routes.newNote).toBe('/editor/new');
        expect(routes.archived).toBe('/archived');
        expect(routes.editNotePattern).toBe('/editor/:id');
    });
    it('generates an existing note path', () => {
        expect(routes.editNote('abc-123')).toBe('/editor/abc-123');
    });
    it('encodes reserved characters in note IDs', () => {
        expect(routes.editNote('a/b ?#')).toBe('/editor/a%2Fb%20%3F%23');
    });
});
