import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteListPage from '../components/NoteListPage';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { IonApp } from '@ionic/react';

const meta: Meta<typeof NoteListPage> = {
    title: 'Components/NoteListPage',
    component: NoteListPage,
};

export default meta;
type Story = StoryObj<typeof NoteListPage>;

// Helper to create a mocked provider
const withMockContext =
    (mockValue: Partial<NoteContextType>) =>
    function MockContextDecorator(StoryFn: React.ComponentType) {
        const defaultValue: NoteContextType = {
            notes: [],
            selectedNoteId: null,
            selectedNoteText: '',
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
            <IonApp>
                <NoteContext.Provider value={defaultValue}>
                    <StoryFn />
                </NoteContext.Provider>
            </IonApp> 
        );
    };

// Short List
export const ShortList: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [
                { id: '1', text: 'This is the first note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '2', text: 'This is another note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '3', text: 'This is the last note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
            ],
        }),
    ],
};

// Long List
export const LongList: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [
                { id: '1', text: 'This is the first note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '2', text: 'This is another note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '3', text: 'This is the third note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '4', text: 'This is the another note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '5', text: 'This is the fourth note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '6', text: 'This is the another note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '7', text: 'This is the last note.', archived: false, createdAt: new Date(), updatedAt: new Date() },
            ],
        }),
    ],
};

// Spaces List
export const SpacesList: Story = {
    args: {},
    decorators: [
        withMockContext({
            notes: [
                { id: '1', text: ' ', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '2', text: ' ', archived: false, createdAt: new Date(), updatedAt: new Date() },
                { id: '3', text: ' ', archived: false, createdAt: new Date(), updatedAt: new Date() },
            ],
        }),
    ],
};

// Empty List
export const EmptyList: Story = {
    args: {},
    decorators: [
        withMockContext({
        }),
    ],
};