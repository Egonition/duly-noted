import type { Meta, StoryObj } from '@storybook/react-vite';
import ArchivedNoteListPage from '../components/ArchivedNoteListPage';
import { fn } from 'storybook/test';
import { NoteContext } from '../context/NoteContext';
import { makeNote, makeNoteContext } from './noteFixtures';

const meta = {
  title: 'Components/ArchivedNoteListPage',
  component: ArchivedNoteListPage,
  tags: ['autodocs'],
  args: { notes: [] },
  decorators: [(Story, { args }) => <NoteContext.Provider value={makeNoteContext({ notes: args.notes, selectNote: fn(), deletePermanently: fn(async () => {}) })}><Story /></NoteContext.Provider>],
} satisfies Meta<typeof ArchivedNoteListPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Populated: Story = { args: { notes: [{ ...makeNote('1', 'Archived shopping list'), archived: true }, { ...makeNote('2', 'Archived reminder'), archived: true }] } };
export const Empty: Story = {};
