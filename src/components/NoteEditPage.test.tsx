import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { makeNote, makeNoteContext } from '../stories/noteFixtures';
import NoteEditPage from './NoteEditPage';

const { navigate, lifecycle } = vi.hoisted(() => ({ navigate: vi.fn(), lifecycle: { leave: () => {}, enter: () => {} } }));
vi.mock('@ionic/react', async (importOriginal) => ({
    ...await importOriginal<typeof import('@ionic/react')>(),
    useIonViewWillLeave: (callback: () => void) => { lifecycle.leave = callback; },
    useIonViewWillEnter: (callback: () => void) => { lifecycle.enter = callback; },
}));
vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
const first = makeNote('1', 'First');
const second = makeNote('2', 'Second');
const edit = () => makeNoteContext({ notes: [first, second] });
const view = (value: NoteContextType, noteId?: string) => <NoteContext.Provider value={value}><NoteEditPage noteId={noteId} /></NoteContext.Provider>;
const draft = () => screen.getByRole('textbox');
const save = () => screen.getByRole('button', { name: 'Save' });

describe('NoteEditPage', () => {
    beforeEach(() => navigate.mockClear());
    it('initializes an existing note and resets when switching notes', () => {
        const { rerender } = render(view(edit(), "1"));
        expect(draft()).toHaveValue('First');
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        rerender(view(edit(), "2"));
        expect(draft()).toHaveValue('Second');
    });
    it('initializes an empty new note', () => {
        render(view(makeNoteContext()));
        expect(draft()).toHaveValue('');
    });
    it('preserves a draft when cached note content changes', () => {
        const { rerender } = render(view(edit(), "1"));
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        rerender(view(makeNoteContext({ notes: [{ ...first, text: 'Server update' }] }), "1"));
        expect(draft()).toHaveValue('Unsaved');
    });
    it('awaits save and prevents duplicate submissions', async () => {
        let finish!: () => void;
        const addNote = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
        render(view(makeNoteContext({ addNote })));
        fireEvent.change(draft(), { target: { value: 'New draft' } });
        fireEvent.click(save());
        expect(save()).toBeDisabled();
        fireEvent.click(save());
        expect(addNote).toHaveBeenCalledTimes(1);
        expect(addNote).toHaveBeenCalledWith('New draft');
        expect(navigate).not.toHaveBeenCalled();
        await act(async () => { finish(); });
        expect(navigate).toHaveBeenCalledWith('/notes');
    });
    it('preserves a failed draft and permits retry', async () => {
        const addNote = vi.fn<(text: string) => Promise<void>>().mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce(undefined);
        render(view(makeNoteContext({ addNote })));
        fireEvent.change(draft(), { target: { value: 'Retry draft' } });
        fireEvent.click(save());
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to create note');
        expect(draft()).toHaveValue('Retry draft');
        expect(navigate).not.toHaveBeenCalled();
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/notes'));
        expect(addNote).toHaveBeenCalledTimes(2);
    });
    it('archives an existing note before navigating', async () => {
        const archiveNote = vi.fn(async () => {});
        render(view({ ...edit(), archiveNote }, "1"));
        fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/archived'));
        expect(archiveNote).toHaveBeenCalledWith('1');
    });
    it('deletes an existing note when saved empty', async () => {
        const deleteNote = vi.fn(async () => {});
        render(view({ ...edit(), deleteNote }, "1"));
        fireEvent.change(draft(), { target: { value: '' } });
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/notes'));
        expect(deleteNote).toHaveBeenCalledWith('1');
    });
    it('shows loading until an existing note arrives', () => {
        const { rerender } = render(view(makeNoteContext({ loading: true }), '1'));
        expect(screen.getByRole('status')).toHaveTextContent('Loading note');
        expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
        rerender(view(edit(), '1'));
        expect(draft()).toHaveValue('First');
    });
    it('shows missing note after loading finishes', () => {
        const { rerender } = render(view(makeNoteContext({ loading: true }), 'missing'));
        rerender(view(makeNoteContext(), 'missing'));
        expect(screen.getByRole('status')).toHaveTextContent('Note not found');
        expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });
    it('shows query failure rather than missing note', () => {
        render(view(makeNoteContext({ queryError: true }), '1'));
        expect(screen.getByRole('alert')).toHaveTextContent('Unable to load note');
    });
    it('keeps the new editor available during initial loading', () => {
        render(view(makeNoteContext({ loading: true })));
        expect(draft()).toHaveValue('');
    });
    it('returns to Archived when cancelling an archived note', () => {
        render(view(makeNoteContext({ notes: [{ ...first, archived: true }] }), '1'));
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(navigate).toHaveBeenCalledWith('/archived');
    });
    it('returns to Archived when saving an archived note', async () => {
        const updateNote = vi.fn(async () => {});
        render(view(makeNoteContext({ notes: [{ ...first, archived: true }], updateNote }), '1'));
        fireEvent.change(draft(), { target: { value: 'Changed' } });
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/archived'));
        expect(updateNote).toHaveBeenCalledWith('1', 'Changed');
    });
    it('returns to Archived when saving an archived note empty', async () => {
        const deleteNote = vi.fn(async () => {});
        render(view(makeNoteContext({ notes: [{ ...first, archived: true }], deleteNote }), '1'));
        fireEvent.change(draft(), { target: { value: '' } });
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/archived'));
        expect(deleteNote).toHaveBeenCalledWith('1');
    });
    it('suppresses pending save navigation after leaving and reentering', async () => {
        let finish!: () => void;
        const addNote = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
        render(view(makeNoteContext({ addNote })));
        fireEvent.change(draft(), { target: { value: 'Pending draft' } });
        fireEvent.click(save());
        act(() => { lifecycle.leave(); lifecycle.enter(); });
        await act(async () => { finish(); });
        expect(addNote).toHaveBeenCalledTimes(1);
        expect(navigate).not.toHaveBeenCalled();
        expect(save()).not.toBeDisabled();
    });
    it('suppresses pending save navigation after unmounting', async () => {
        let finish!: () => void;
        const addNote = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
        const { unmount } = render(view(makeNoteContext({ addNote })));
        fireEvent.change(draft(), { target: { value: 'Pending draft' } });
        fireEvent.click(save());
        unmount();
        await act(async () => { finish(); });
        expect(navigate).not.toHaveBeenCalled();
    });
    it('reports update failure, preserves the draft and clears the error on retry', async () => {
        let finish!: () => void;
        const updateNote = vi.fn<(id: string, text: string) => Promise<void>>()
            .mockRejectedValueOnce(new Error('Private server detail'))
            .mockImplementationOnce(() => new Promise<void>(resolve => { finish = resolve; }));
        render(view({ ...edit(), updateNote }, '1'));
        fireEvent.change(draft(), { target: { value: 'Changed' } });
        fireEvent.click(save());
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to save changes');
        expect(screen.getByRole('alert')).not.toHaveTextContent('Private server detail');
        expect(draft()).toHaveValue('Changed');
        expect(navigate).not.toHaveBeenCalled();
        fireEvent.click(save());
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        await act(async () => { finish(); });
        expect(navigate).toHaveBeenCalledWith('/notes');
    });

    it('reports archive failure and retains the draft', async () => {
        const archiveNote = vi.fn<(id: string) => Promise<void>>().mockRejectedValue(new Error('Offline'));
        render(view({ ...edit(), archiveNote }, '1'));
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to archive note');
        expect(draft()).toHaveValue('Unsaved');
        expect(navigate).not.toHaveBeenCalled();
    });

    it('reports deletion failure when saving an empty existing note', async () => {
        const deleteNote = vi.fn<(id: string) => Promise<void>>().mockRejectedValue(new Error('Offline'));
        render(view({ ...edit(), deleteNote }, '1'));
        fireEvent.change(draft(), { target: { value: '' } });
        fireEvent.click(save());
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to delete note');
        expect(draft()).toHaveValue('');
        expect(navigate).not.toHaveBeenCalled();
    });

    it('suppresses a mutation error after leaving the editor', async () => {
        let fail!: (reason: Error) => void;
        const addNote = vi.fn(() => new Promise<void>((_, reject) => { fail = reject; }));
        render(view(makeNoteContext({ addNote })));
        fireEvent.change(draft(), { target: { value: 'Pending draft' } });
        fireEvent.click(save());
        act(() => { lifecycle.leave(); lifecycle.enter(); });
        await act(async () => { fail(new Error('Offline')); });
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        expect(navigate).not.toHaveBeenCalled();
    });
    it('shows sharing failure without losing the draft or navigating', async () => {
        const shareNote = vi.fn().mockRejectedValue(new Error('Failed'));
        render(view({ ...edit(), shareNote }, '1'));
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        fireEvent.click(screen.getByRole('button', { name: 'Share' }));
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to share note');
        expect(draft()).toHaveValue('Unsaved');
        expect(navigate).not.toHaveBeenCalled();
    });
});
