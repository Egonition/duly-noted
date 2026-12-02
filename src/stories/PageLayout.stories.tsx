import type { Meta, StoryObj } from '@storybook/react-vite';
import PageLayout from '../components/PageLayout';


const meta = {
  title: 'Components/PageLayout',
  component: PageLayout,
  tags: ['autodocs'],
  args: { title: 'Notes', children: <div style={{ padding: 16 }}>Sample page content.</div> },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {};
export const Condensed: Story = { args: { condensed: true } };
