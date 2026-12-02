import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteEditorActions from '../components/NoteEditorActions';
import { fn } from 'storybook/test';

const meta = {
  title: 'Components/NoteEditorActions',
  component: NoteEditorActions,
  tags: ['autodocs'],
  args: { pending: false, hasSelectedNote: false, onSave: fn(), onCancel: fn(), onArchive: fn(), onDelete: fn(), onShare: fn() },
  
} satisfies Meta<typeof NoteEditorActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NewNote: Story = {};
export const ExistingNote: Story = { args: { hasSelectedNote: true } };
export const Pending: Story = { args: { hasSelectedNote: true, pending: true } };
