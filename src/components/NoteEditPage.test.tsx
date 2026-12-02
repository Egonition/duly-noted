import { act, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { makeNote, makeNoteContext } from '../stories/noteFixtures';
import NoteEditPage from './NoteEditPage';

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));
vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
const first = makeNote('1', 'First');
const second = makeNote('2', 'Second');
const edit = (id = '1') => makeNoteContext({ notes: [first, second], selection: { mode: 'edit', noteId: id } });
const view = (value: NoteContextType) => <NoteContext.Provider value={value}><NoteEditPage /></NoteContext.Provider>;
const draft = () => screen.getByRole('textbox');
const save = () => screen.getByRole('button', { name: 'Save' });

describe('NoteEditPage', () => {
    beforeEach(() => navigate.mockClear());
    it('initializes an existing note and resets when switching notes', () => {
        const { rerender } = render(view(edit()));
        expect(draft()).toHaveValue('First');
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        rerender(view(edit('2')));
        expect(draft()).toHaveValue('Second');
    });
    it('initializes an empty new note', () => {
        render(view(makeNoteContext({ selection: { mode: 'create' } })));
        expect(draft()).toHaveValue('');
    });
    it('preserves a draft when cached note content changes', () => {
        const { rerender } = render(view(edit()));
        fireEvent.change(draft(), { target: { value: 'Unsaved' } });
        rerender(view(makeNoteContext({ notes: [{ ...first, text: 'Server update' }], selection: { mode: 'edit', noteId: '1' } })));
        expect(draft()).toHaveValue('Unsaved');
    });
    it('awaits save and prevents duplicate submissions', async () => {
        let finish!: () => void;
        const addNote = vi.fn(() => new Promise<void>(resolve => { finish = resolve; }));
        const clearNote = vi.fn();
        render(view(makeNoteContext({ selection: { mode: 'create' }, addNote, clearNote })));
        fireEvent.change(draft(), { target: { value: 'New draft' } });
        fireEvent.click(save());
        expect(save()).toBeDisabled();
        fireEvent.click(save());
        expect(addNote).toHaveBeenCalledTimes(1);
        expect(addNote).toHaveBeenCalledWith('New draft');
        expect(navigate).not.toHaveBeenCalled();
        expect(clearNote).not.toHaveBeenCalled();
        await act(async () => { finish(); });
        expect(clearNote).toHaveBeenCalledTimes(1);
        expect(navigate).toHaveBeenCalledWith('/tab1');
    });
    it('preserves a failed draft and permits retry', async () => {
        const addNote = vi.fn<(text: string) => Promise<void>>().mockRejectedValueOnce(new Error('Offline')).mockResolvedValueOnce(undefined);
        render(view(makeNoteContext({ selection: { mode: 'create' }, addNote })));
        fireEvent.change(draft(), { target: { value: 'Retry draft' } });
        fireEvent.click(save());
        expect(await screen.findByRole('alert')).toHaveTextContent('Unable to complete note operation');
        expect(draft()).toHaveValue('Retry draft');
        expect(navigate).not.toHaveBeenCalled();
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/tab1'));
        expect(addNote).toHaveBeenCalledTimes(2);
    });
    it('archives an existing note before navigating', async () => {
        const archiveNote = vi.fn(async () => {});
        render(view({ ...edit(), archiveNote }));
        fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/tab3'));
        expect(archiveNote).toHaveBeenCalledWith('1');
    });
    it('deletes an existing note when saved empty', async () => {
        const deleteNote = vi.fn(async () => {});
        render(view({ ...edit(), deleteNote }));
        fireEvent.change(draft(), { target: { value: '' } });
        fireEvent.click(save());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('/tab1'));
        expect(deleteNote).toHaveBeenCalledWith('1');
    });
});
