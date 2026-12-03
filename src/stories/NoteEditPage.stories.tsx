import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteEditPage from '../components/NoteEditPage';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { makeNote, makeNoteContext } from './noteFixtures';

const meta: Meta<typeof NoteEditPage> = {
    title: 'Components/NoteEditPage',
    component: NoteEditPage,
};

export default meta;
type Story = StoryObj<typeof NoteEditPage>;

// Helper to create a mocked provider
const withMockContext =
    (mockValue: Partial<NoteContextType>) =>
    function MockContextDecorator(Story: React.ComponentType) {
        const defaultValue = makeNoteContext(mockValue);

        return (
            <NoteContext.Provider value={defaultValue}>
                <Story />
            </NoteContext.Provider>
        );
    };

// Short Note
export const ShortText: Story = {
    args: { noteId: "1" },
    decorators: [
        withMockContext({
            notes: [makeNote('1', 'This is a short note.')],

        }),
    ],
};

// Long Note
export const LongText: Story = {
    args: { noteId: "2" },
    decorators: [
        withMockContext({
            notes: [makeNote('2', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.')],

        }),
    ],
};

// Empty Note
export const EmptyText: Story = {
    args: { noteId: "3" },
    decorators: [
        withMockContext({
            notes: [makeNote('3', '')],

        }),
    ],
};

export const Loading: Story = {
    args: { noteId: '1' },
    decorators: [withMockContext({ loading: true })],
};

export const MissingNote: Story = {
    args: { noteId: 'missing' },
    decorators: [withMockContext({})],
};

export const QueryError: Story = {
    args: { noteId: '1' },
    decorators: [withMockContext({ queryError: true })],
};

export const ArchivedNote: Story = {
    args: { noteId: '1' },
    decorators: [withMockContext({ notes: [{ ...makeNote('1', 'An archived note.'), archived: true }] })],
};
