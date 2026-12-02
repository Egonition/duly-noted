import type { Meta, StoryObj } from '@storybook/react-vite';
import ErrorMessage from '../components/ErrorMessage';


const meta = {
  title: 'Components/ErrorMessage',
  component: ErrorMessage,
  tags: ['autodocs'],
  args: { message: 'Unable to complete note operation. Please try again.' },
  
} satisfies Meta<typeof ErrorMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const VisibleError: Story = {};
export const NoError: Story = { args: { message: '' } };
