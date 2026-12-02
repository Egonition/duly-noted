import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ReactNode } from 'react';
import { NoteContext } from '../context/NoteContext';
import { makeNote, makeNoteContext } from '../stories/noteFixtures';
import ArchivedNoteListPage from './ArchivedNoteListPage';

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));
vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('@ionic/react', () => ({ IonButton: ({ children, disabled, onClick }: { children: ReactNode; disabled: boolean; onClick: () => void }) => <button disabled={disabled} onClick={onClick}>{children}</button> }));
vi.mock('./PageLayout', () => ({ default: ({ children, title }: { children: ReactNode; title: string }) => <main><h1>{title}</h1>{children}</main> }));
vi.mock('./ConfirmDialog', () => ({ default: ({ isOpen, onDidDismiss, onConfirm }: { isOpen: boolean; onDidDismiss: () => void; onConfirm: () => void | Promise<void> }) => isOpen ? <div role="dialog"><button onClick={onDidDismiss}>Cancel confirmation</button><button onClick={() => { void onConfirm(); }}>Confirm deletion</button></div> : null }));
const note = { ...makeNote('1', 'Archived example'), archived: true };
function setup(notes = [note], deletePermanently = vi.fn<(id: string) => Promise<void>>().mockResolvedValue(undefined)) {
  const selectNote = vi.fn();
  render(<NoteContext.Provider value={makeNoteContext({ notes, selectNote, deletePermanently })}><ArchivedNoteListPage notes={notes} /></NoteContext.Provider>);
  return { selectNote, deletePermanently };
}
const requestDelete = () => fireEvent.click(screen.getByRole('button', { name: /delete permanently/i }));
const confirm = () => fireEvent.click(screen.getByRole('button', { name: 'Confirm deletion' }));
describe('ArchivedNoteListPage', () => {
  beforeEach(() => navigate.mockClear());
  it('renders an empty state', () => { setup([]); expect(screen.getByText(/no notes yet/i)).toBeInTheDocument(); });
  it('selects and navigates to the editor', () => { const { selectNote } = setup(); fireEvent.click(screen.getByText(note.text)); expect(selectNote).toHaveBeenCalledWith('1'); expect(navigate).toHaveBeenCalledWith('/tab2'); });
  it('cancels deletion without calling the mutation', () => { const { deletePermanently } = setup(); requestDelete(); expect(screen.getByRole('dialog')).toBeInTheDocument(); fireEvent.click(screen.getByRole('button', { name: 'Cancel confirmation' })); expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); expect(deletePermanently).not.toHaveBeenCalled(); });
  it('awaits confirmed deletion and disables further requests', async () => {
    let finish!: () => void;
    const mutation = vi.fn<(id: string) => Promise<void>>(
        () => new Promise<void>(resolve => { finish = resolve; })
    );
    setup([note], mutation); requestDelete(); expect(mutation).not.toHaveBeenCalled(); confirm();
    expect(mutation).toHaveBeenCalledWith('1'); expect(screen.getByRole('button', { name: /delete permanently/i })).toBeDisabled();
    await act(async () => { finish(); }); expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); expect(screen.getByRole('button', { name: /delete permanently/i })).toBeEnabled();
  });
  it('reports failure and allows retry', async () => {
    const mutation = vi.fn<(id: string) => Promise<void>>().mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce(undefined);
    setup([note], mutation); requestDelete(); confirm(); expect(await screen.findByRole('alert')).toHaveTextContent('Unable to delete note');
    requestDelete(); confirm(); await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument()); expect(screen.queryByRole('alert')).not.toBeInTheDocument(); expect(mutation).toHaveBeenCalledTimes(2);
  });
});
