import { act, render, screen, fireEvent } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import EditorPage from './EditorPage';
import { NoteContext } from '../context/NoteContext';
import { makeNoteContext, makeNote } from '../stories/noteFixtures';

const { lifecycle, params } = vi.hoisted(() => ({ lifecycle: { leave: () => {} }, params: { id: undefined as string | undefined } }));
vi.mock('@ionic/react', async (importOriginal) => ({
    ...await importOriginal<typeof import('@ionic/react')>(),
    useIonViewDidLeave: (callback: () => void) => { lifecycle.leave = callback; },
}));
vi.mock('react-router-dom', () => ({ useParams: () => params, useNavigate: () => vi.fn() }));
vi.mock('../components/PageLayout', () => ({ default: ({ children }: { children: ReactNode }) => <div>{children}</div> }));

it('resets a new draft when the editor page leaves', () => {
    params.id = undefined;
    render(<NoteContext.Provider value={makeNoteContext()}><EditorPage /></NoteContext.Provider>);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Unsaved' } });
    act(() => lifecycle.leave());
    expect(screen.getByRole('textbox')).toHaveValue('');
});

it('resolves the URL parameter and restores saved text after leaving', () => {
    params.id = '1';
    render(<NoteContext.Provider value={makeNoteContext({ notes: [makeNote('1', 'Saved')] })}><EditorPage /></NoteContext.Provider>);
    expect(screen.getByRole('textbox')).toHaveValue('Saved');
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Unsaved' } });
    act(() => lifecycle.leave());
    expect(screen.getByRole('textbox')).toHaveValue('Saved');
});
