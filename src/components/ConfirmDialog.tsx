import { IonAlert } from '@ionic/react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onDidDismiss: () => void;
  header: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
}

export default function ConfirmDialog({ isOpen, onDidDismiss, header, message, cancelLabel, confirmLabel, onConfirm }: ConfirmDialogProps) {
  return (
    <IonAlert
      isOpen={isOpen}
      onDidDismiss={onDidDismiss}
      header={header}
      message={message}
      buttons={[
        { text: cancelLabel, role: 'cancel' },
        { text: confirmLabel, handler: onConfirm }
      ]}
    />
  );
}
