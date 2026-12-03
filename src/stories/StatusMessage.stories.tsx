import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import StatusMessage from '../components/StatusMessage';
const meta = { title: 'Components/StatusMessage', component: StatusMessage, tags: ['autodocs'] } satisfies Meta<typeof StatusMessage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Loading: Story = { args: { kind: 'loading', title: 'Loading notes...', message: 'Retrieving your notes. Please wait.' } };
export const Error: Story = { args: { kind: 'error', title: 'Unable to load notes', actions: [{ label: 'Try Again', onClick: fn() }] } };
export const Refreshing: Story = { args: { kind: 'loading', title: 'Refreshing notes...', compact: true } };
