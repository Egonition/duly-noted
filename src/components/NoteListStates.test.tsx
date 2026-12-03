import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import type { ReactNode } from 'react';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { makeNote, makeNoteContext } from '../stories/noteFixtures';
import NoteListPage from './NoteListPage';
import ArchivedNoteListPage from './ArchivedNoteListPage';

vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('@ionic/react', () => ({
    IonButton: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <button onClick={onClick}>{children}</button>,
    IonSpinner: () => <span />,
    IonFab: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    IonFabButton: ({ children, disabled, onClick }: { children: ReactNode; disabled?: boolean; onClick: () => void }) => <button disabled={disabled} onClick={onClick}>{children}</button>,
    IonIcon: () => <span />,
}));
vi.mock('./PageLayout', () => ({ default: ({ children }: { children: ReactNode }) => <main>{children}</main> }));
vi.mock('./ConfirmDialog', () => ({ default: () => null }));

describe.each([
    { name: 'active', Page: NoteListPage, archived: false, empty: /no notes yet/i },
    { name: 'archived', Page: ArchivedNoteListPage, archived: true, empty: /no archived notes yet/i },
])('$name note list', ({ Page, archived, empty }) => {
    const note = { ...makeNote('1', 'Cached example'), archived };
    function setup(state: Partial<NoteContextType>) {
        const context = makeNoteContext(state);
        return <NoteContext.Provider value={context}><Page notes={archived ? context.archivedNotes : context.activeNotes} /></NoteContext.Provider>;
    }
    it('shows initial loading instead of an empty state', () => {
        render(setup({ loading: true, hasLoaded: false }));
        expect(screen.getByRole('status')).toHaveTextContent('Loading notes');
        expect(screen.queryByText(empty)).not.toBeInTheDocument();
    });
    it('shows initial failure and allows retry', () => {
        const retryNotes = vi.fn(async () => {});
        render(setup({ queryError: true, hasLoaded: false, retryNotes }));
        expect(screen.getByRole('alert')).toHaveTextContent('Unable to load notes');
        expect(screen.queryByText(empty)).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
        expect(retryNotes).toHaveBeenCalledTimes(1);
    });
    it('shows the empty state only after successful retrieval', () => {
        const { rerender } = render(setup({ queryError: true, hasLoaded: false }));
        rerender(setup({ hasLoaded: true }));
        expect(screen.getByText(empty)).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    it('retains notes while refreshing', () => {
        render(setup({ notes: [note], loading: true, refreshing: true, hasLoaded: true }));
        expect(screen.getByRole('status')).toHaveTextContent('Refreshing notes');
        expect(screen.getByText(note.text)).toBeInTheDocument();
    });
    it('retains notes after a failed refresh', () => {
        render(setup({ notes: [note], queryError: true, hasLoaded: true }));
        expect(screen.getByRole('alert')).toHaveTextContent('Previously retrieved notes may be out of date');
        expect(screen.getByText(note.text)).toBeInTheDocument();
    });
});
