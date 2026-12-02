import type { Meta, StoryObj } from '@storybook/react-vite';
import EmptyState from '../components/EmptyState';


const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  args: { message: 'No notes yet.' },
  
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoNotes: Story = {};
export const NoSelection: Story = { args: { message: 'Select a note to edit.', editor: true } };
