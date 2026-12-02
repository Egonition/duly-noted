import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteCard from '../components/NoteCard';


const meta = {
  title: 'Components/NoteCard',
  component: NoteCard,
  tags: ['autodocs'],
  args: { children: 'A sample note card.' },
  
} satisfies Meta<typeof NoteCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ArchivedLayout: Story = { args: { stacked: true, children: <><p>Archived note</p><small>Last updated: yesterday</small></> } };
