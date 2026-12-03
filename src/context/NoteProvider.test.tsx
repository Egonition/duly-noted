import { act, renderHook, waitFor } from '@testing-library/react';
import { createNoteCache } from '../graphql/cache';
import { MockedProvider } from '@apollo/client/testing/react';
import type { MockedResponse } from '@apollo/client/testing';
import type { ReactNode } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { NoteProvider } from './NoteProvider';
import { useNoteContext } from './useNoteContext';
import { GET_ALL_NOTES, CREATE_NOTE, UPDATE_NOTE, DELETE_NOTE } from '../graphql/notes';
import { makeNote } from '../stories/noteFixtures';

const first = { ...makeNote('1', 'First'), __typename: 'Note' };
const second = { ...makeNote('2', 'Second'), archived: true, __typename: 'Note' };
const third = { ...makeNote('3', 'Third'), __typename: 'Note' };

async function setup(mocks: MockedResponse[] = []) {
    const queryResult = vi.fn(() => ({ data: { notes: [first, second] } }));
    const cache = createNoteCache();
    const wrapper = ({ children }: { children: ReactNode }) => (
        <MockedProvider cache={cache} mocks={[
            { request: { query: GET_ALL_NOTES }, result: queryResult, maxUsageCount: 10 },
            ...mocks,
        ]}>
            <NoteProvider>{children}</NoteProvider>
        </MockedProvider>
    );
    const hook = renderHook(() => useNoteContext(), { wrapper });
    await waitFor(() => expect(hook.result.current.notes).toHaveLength(2));
    return { ...hook, queryResult, cache };
}

describe('NoteProvider', () => {
    it('initializes and derives active and archived collections', async () => {
        const { result } = await setup();
        expect(result.current.activeNotes).toEqual([first]);
        expect(result.current.archivedNotes).toEqual([second]);
    });
    it('exposes note data without mutable selection state', async () => {
        const { result } = await setup();
        expect(result.current.notes).toEqual([first, second]);
        expect(result.current).not.toHaveProperty('selection');
        expect(result.current).not.toHaveProperty('selectNote');
    });
    it('inserts a created note without refetching', async () => {
        const { result, queryResult } = await setup([{ request: { query: CREATE_NOTE, variables: { note: { text: 'Third', archived: false } } }, result: { data: { createNote: third } } }]);
        await act(async () => { await result.current.addNote(' Third '); });
        expect(result.current.notes).toEqual([first, second, third]);
        expect(queryResult).toHaveBeenCalledTimes(1);
    });
    it('normalizes updates without refetching', async () => {
        const updated = { ...first, text: 'Changed' };
        const { result, queryResult } = await setup([{ request: { query: UPDATE_NOTE, variables: { id: '1', note: { text: 'Changed' } } }, result: { data: { updateNote: updated } } }]);
        await act(async () => { await result.current.updateNote('1', 'Changed'); });
        expect(result.current.notes).toEqual([updated, second]);
        expect(queryResult).toHaveBeenCalledTimes(1);
    });
    it('moves archived notes between derived collections without refetching', async () => {
        const archived = { ...first, archived: true };
        const { result, queryResult } = await setup([{ request: { query: UPDATE_NOTE, variables: { id: '1', note: { archived: true } } }, result: { data: { updateNote: archived } } }]);
        await act(async () => { await result.current.archiveNote('1'); });
        expect(result.current.activeNotes).toEqual([]);
        expect(result.current.archivedNotes).toEqual([archived, second]);
        expect(queryResult).toHaveBeenCalledTimes(1);
    });
    it('removes a permanently deleted note without refetching', async () => {
        const { result, queryResult } = await setup([{ request: { query: DELETE_NOTE, variables: { id: '2' } }, result: { data: { deleteNote: { id: '2', __typename: 'Note' } } } }]);
        await act(async () => { await result.current.deletePermanently('2'); });
        expect(result.current.notes).toEqual([first]);
        expect(result.current.archivedNotes).toEqual([]);
        expect(queryResult).toHaveBeenCalledTimes(1);
    });
    it('preserves cached notes after a failed mutation', async () => {
        const { result } = await setup([{ request: { query: UPDATE_NOTE, variables: { id: '1', note: { text: 'Changed' } } }, error: new Error('Offline') }]);
        await act(async () => { await expect(result.current.updateNote('1', 'Changed')).rejects.toThrow('Offline'); });
        expect(result.current.notes).toEqual([first, second]);
    });
    it('exposes initial loading and clears it after success', async () => {
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[{ request: { query: GET_ALL_NOTES }, delay: 100, result: { data: { notes: [first] } } }]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        expect(result.current.loading).toBe(true);
        expect(result.current.queryError).toBe(false);
        await waitFor(() => expect(result.current.loading).toBe(false));
        expect(result.current.notes).toEqual([first]);
        expect(result.current.queryError).toBe(false);
    });
    it('exposes a failed initial query', async () => {
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[{ request: { query: GET_ALL_NOTES }, error: new Error('Offline') }]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        await waitFor(() => expect(result.current.queryError).toBe(true));
        expect(result.current.loading).toBe(false);
        expect(result.current.notes).toEqual([]);
    });
    it('distinguishes a successful empty collection from initial loading', async () => {
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[{ request: { query: GET_ALL_NOTES }, result: { data: { notes: [] } } }]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        expect(result.current.hasLoaded).toBe(false);
        await waitFor(() => expect(result.current.hasLoaded).toBe(true));
        expect(result.current.notes).toEqual([]);
        expect(result.current.queryError).toBe(false);
    });

    it('recovers from an initial query failure through retry', async () => {
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[
                { request: { query: GET_ALL_NOTES }, error: new Error('Offline') },
                { request: { query: GET_ALL_NOTES }, result: { data: { notes: [first] } } },
            ]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        await waitFor(() => expect(result.current.queryError).toBe(true));
        expect(result.current.hasLoaded).toBe(false);
        await act(async () => { await result.current.retryNotes(); });
        await waitFor(() => expect(result.current.notes).toEqual([first]));
        expect(result.current.queryError).toBe(false);
        expect(result.current.hasLoaded).toBe(true);
    });

    it('preserves retrieved notes after a failed refresh and allows recovery', async () => {
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[
                { request: { query: GET_ALL_NOTES }, result: { data: { notes: [first] } } },
                { request: { query: GET_ALL_NOTES }, error: new Error('Offline') },
                { request: { query: GET_ALL_NOTES }, result: { data: { notes: [second] } } },
            ]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        await waitFor(() => expect(result.current.hasLoaded).toBe(true));
        await act(async () => { await result.current.retryNotes(); });
        await waitFor(() => expect(result.current.queryError).toBe(true));
        expect(result.current.notes).toEqual([first]);
        expect(result.current.hasLoaded).toBe(true);
        await act(async () => { await result.current.retryNotes(); });
        await waitFor(() => expect(result.current.notes).toEqual([second]));
        expect(result.current.queryError).toBe(false);
    });

    it('exposes refreshing and ignores duplicate retry requests', async () => {
        const response = vi.fn(() => ({ data: { notes: [second] } }));
        const wrapper = ({ children }: { children: ReactNode }) => (
            <MockedProvider cache={createNoteCache()} mocks={[
                { request: { query: GET_ALL_NOTES }, result: { data: { notes: [first] } } },
                { request: { query: GET_ALL_NOTES }, delay: 200, result: response },
            ]}>
                <NoteProvider>{children}</NoteProvider>
            </MockedProvider>
        );
        const { result } = renderHook(() => useNoteContext(), { wrapper });
        await waitFor(() => expect(result.current.hasLoaded).toBe(true));
        let pending: Promise<void> = Promise.resolve();
        act(() => {
            pending = result.current.retryNotes();
            void result.current.retryNotes();
        });
        await waitFor(() => expect(result.current.refreshing).toBe(true));
        expect(result.current.notes).toEqual([first]);
        await act(async () => { await pending; });
        await waitFor(() => expect(result.current.notes).toEqual([second]));
        expect(result.current.refreshing).toBe(false);
        expect(response).toHaveBeenCalledTimes(1);
    });
});
