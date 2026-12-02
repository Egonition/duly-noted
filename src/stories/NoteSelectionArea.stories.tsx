import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteSelectionArea from '../components/NoteSelectionArea';
import { fn } from 'storybook/test';

const meta = {
  title: 'Components/NoteSelectionArea',
  component: NoteSelectionArea,
  tags: ['autodocs'],
  args: { children: 'Select this note with a click, Enter or Space.', onSelect: fn() },
  
} satisfies Meta<typeof NoteSelectionArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectableContent: Story = {};
