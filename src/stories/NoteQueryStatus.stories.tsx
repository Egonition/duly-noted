import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import NoteQueryStatus from '../components/NoteQueryStatus';
import { NoteContext } from '../context/NoteContext';
import type { NoteContextType } from '../context/types';
import { makeNoteContext } from './noteFixtures';

const meta = {
    title: 'Components/NoteQueryStatus',
    component: NoteQueryStatus,
    tags: ['autodocs'],
} satisfies Meta<typeof NoteQueryStatus>;

export default meta;
type Story = StoryObj<typeof meta>;

function withState(state: Partial<NoteContextType>) {
    return function MockQueryState() {
        return (
            <NoteContext.Provider value={makeNoteContext(state)}>
                <NoteQueryStatus />
            </NoteContext.Provider>
        );
    };
}

export const Loading: Story = {
    render: withState({
        loading: true,
        hasLoaded: false,
    }),
};

export const Refreshing: Story = {
    render: withState({
        loading: true,
        refreshing: true,
        hasLoaded: true,
    }),
};

export const QueryError: Story = {
    render: withState({
        queryError: true,
        hasLoaded: false,
        retryNotes: fn(async () => {}),
    }),
};

export const FailedRefresh: Story = {
    render: withState({
        queryError: true,
        hasLoaded: true,
        retryNotes: fn(async () => {}),
    }),
};
