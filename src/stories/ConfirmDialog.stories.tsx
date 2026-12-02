import type { Meta, StoryObj } from '@storybook/react-vite';
import ConfirmDialog from '../components/ConfirmDialog';
import { fn } from 'storybook/test';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { IonButton } from '@ionic/react';
function DialogDemo(args: ComponentProps<typeof ConfirmDialog>) {
  const [open, setOpen] = useState(false);
  return <>
    <IonButton onClick={() => setOpen(true)}>Open confirmation</IonButton>
    <ConfirmDialog {...args} isOpen={open} onDidDismiss={() => { setOpen(false); args.onDidDismiss(); }} />
  </>;
}
const meta = {
  title: 'Components/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  args: { isOpen: false, header: 'Delete note', message: 'Are you sure you want to delete this note?', cancelLabel: 'Cancel', confirmLabel: 'Delete', onConfirm: fn(), onDidDismiss: fn() },
  
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DeleteConfirmation: Story = { render: args => <DialogDemo {...args} /> };
