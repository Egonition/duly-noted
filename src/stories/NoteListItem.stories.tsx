import type { Meta, StoryObj } from '@storybook/react-vite';
import NoteListItem from '../components/NoteListItem';

const meta: Meta<typeof NoteListItem> = {
    title: 'Components/NoteListItem',
    component: NoteListItem,
};

export default meta;

type Story = StoryObj<typeof NoteListItem>;

const previewArgs = {
    onClick: () => console.log('NoteListItem clicked')
};

// Short Text
export const ShortText: Story = {
    args: {
        ...previewArgs,
        id: '1',
        text: 'This is a short note.',
        updatedAt: "2024-01-01T16:30:00.000Z",
    },
};

// Long Text
export const LongText: Story = {
    args: {
        ...previewArgs,
        id: '2',
        text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
        updatedAt: "2024-01-01T16:30:00.000Z",
    },
};

// Spaces Only
export const SpacesOnly: Story = {
    args: {
        ...previewArgs,
        id: '4',
        text: " ",
        updatedAt: "2024-01-01T16:30:00.000Z",
    }
}

// Empty Text
export const EmptyText: Story = {
    args: {
        ...previewArgs,
        id: '3',
        text: '',
        updatedAt: "2024-01-01T16:30:00.000Z",
    },
};

// Markdown Text
export const MarkdownText: Story = {
    args: {
        ...previewArgs,
        id: '4',
        text: "React _is_ **fun**!",
        updatedAt: "2024-01-01T16:30:00.000Z"
    }
}