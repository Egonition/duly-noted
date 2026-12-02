import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteEditPage from '../components/NoteEditPage';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';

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
        const defaultValue: NoteContextType = {
            notes: [],
            selectedNoteId: null,
            selectedNoteText: "",
            isNewNote: false,
            setSelectedNote: () => {},
            clearNote: () => {},
            addNote: () => {},
            updateNote: () => {},
            deleteNote: () => {},
            archiveNote: () => {},
            deletePermanently: () => {},
            shareNote: () => {},
            shareAllNotes: () => {},
            ...mockValue,
        };

        return (
            <NoteContext.Provider value={defaultValue}>
                <Story />
            </NoteContext.Provider>
        );
    };

// Short Note
export const ShortText: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [{ id: '1', text: 'This is a short note.', archived: false, createdAt: new Date(), updatedAt: new Date() }],
            selectedNoteId: '1',
            selectedNoteText: 'This is a short note.',
            isNewNote: false,
        }),
    ],
};

// Long Note
export const LongText: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [{ id: '2', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', archived: false, createdAt: new Date(), updatedAt: new Date()}],
            selectedNoteId: '2',
            selectedNoteText: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            isNewNote: false,
        }),
    ],
};

// Empty Note
export const EmptyText: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [{ id: '3', text: '', archived: false, createdAt: new Date(), updatedAt: new Date()}],
            selectedNoteId: '3',
            selectedNoteText: '',
            isNewNote: false,
        }),
    ],
};
