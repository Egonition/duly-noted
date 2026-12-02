import type { Meta, StoryObj } from '@storybook/react-vite';
import ArchivedNoteListItem from '../components/ArchivedNoteListItem';
import { fn } from 'storybook/test';
import { makeNote } from './noteFixtures';

const meta = {
  title: 'Components/ArchivedNoteListItem',
  component: ArchivedNoteListItem,
  tags: ['autodocs'],
  args: { note: { ...makeNote('1', 'An archived note.'), archived: true }, pending: false, onSelect: fn(), onDelete: fn() },
  
} satisfies Meta<typeof ArchivedNoteListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const PendingDeletion: Story = { args: { pending: true } };
