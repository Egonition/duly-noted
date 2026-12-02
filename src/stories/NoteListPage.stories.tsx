import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteListPage from '../components/NoteListPage';
import { NoteContext } from '../context/NoteContext';
import { makeNote, makeNoteContext } from './noteFixtures';

const meta = {
    title: 'Components/NoteListPage',
    component: NoteListPage,
    decorators: [(Story, { args }) => (
        <NoteContext.Provider value={makeNoteContext({ notes: args.notes })}>
            <Story />
        </NoteContext.Provider>
    )],
} satisfies Meta<typeof NoteListPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ShortList: Story = {
    args: { notes: [
                makeNote('1', 'This is the first note.'),
                makeNote('2', 'This is another note.'),
                makeNote('3', 'This is the last note.'),
            ] },
};

export const LongList: Story = {
    args: { notes: [
                makeNote('1', 'This is the first note.'),
                makeNote('2', 'This is another note.'),
                makeNote('3', 'This is the third note.'),
                makeNote('4', 'This is the another note.'),
                makeNote('5', 'This is the fourth note.'),
                makeNote('6', 'This is the another note.'),
                makeNote('7', 'This is the last note.'),
            ] },
};

export const SpacesList: Story = {
    args: { notes: [
                makeNote('1', ' '),
                makeNote('2', ' '),
                makeNote('3', ' '),
            ] },
};

export const EmptyList: Story = {
    args: { notes: [] },
};
