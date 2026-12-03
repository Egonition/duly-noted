import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
vi.mock('@ionic/react', () => ({
    IonButton: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <button onClick={onClick}>{children}</button>,
    IonSpinner: () => <span aria-hidden="true" />,
}));
import NoteQueryStatus from './NoteQueryStatus';
import { NoteContext } from '../context/NoteContext';
import { makeNoteContext } from '../stories/noteFixtures';
import type { NoteContextType } from '../context/types';
function show(overrides: Partial<NoteContextType>) {
    return render(<NoteContext.Provider value={makeNoteContext(overrides)}><NoteQueryStatus /></NoteContext.Provider>);
}
describe('NoteQueryStatus', () => {
    it('announces initial loading', () => {
        show({ loading: true, hasLoaded: false });
        expect(screen.getByRole('status')).toHaveTextContent('Loading notes');
    });
    it('announces refreshing', () => {
        show({ loading: true, refreshing: true, hasLoaded: true });
        expect(screen.getByRole('status')).toHaveTextContent('Refreshing notes');
    });
    it('offers retry after failure', () => {
        const retryNotes = vi.fn(async () => {});
        show({ queryError: true, hasLoaded: false, retryNotes });
        expect(screen.getByRole('alert')).toHaveTextContent('Unable to load notes');
        fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
        expect(retryNotes).toHaveBeenCalledTimes(1);
    });
    it('warns about stale data after failed refresh', () => {
        show({ queryError: true, hasLoaded: true });
        expect(screen.getByRole('alert')).toHaveTextContent('may be out of date');
    });
    it('renders nothing after success', () => {
        const { container } = show({ hasLoaded: true });
        expect(container).toBeEmptyDOMElement();
    });
});
