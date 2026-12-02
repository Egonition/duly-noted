import { renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import type { ReactNode } from 'react';
import { NoteContext } from './NoteContext';
import { useNoteContext } from './useNoteContext';
import { makeNoteContext } from '../stories/noteFixtures';

it('returns the supplied context', () => {
    const value = makeNoteContext();
    const wrapper = ({ children }: { children: ReactNode }) => <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
    expect(renderHook(() => useNoteContext(), { wrapper }).result.current).toBe(value);
});
it('rejects usage outside a provider', () => {
    expect(() => renderHook(() => useNoteContext())).toThrow('useNoteContext must be used within a NoteProvider.');
});
