import type { Meta, StoryObj } from '@storybook/react-vite';
import RouteStatus from '../components/RouteStatus';

const meta = {
    title: 'Components/RouteStatus',
    component: RouteStatus,
    tags: ['autodocs'],
} satisfies Meta<typeof RouteStatus>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = { args: { kind: 'loading' } };
export const MissingNote: Story = { args: { kind: 'missing' } };
export const QueryError: Story = { args: { kind: 'error' } };
export const PageNotFound: Story = { args: { kind: 'notFound' } };
