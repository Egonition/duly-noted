import "../theme/variables.css";
import { IonButton, IonSpinner } from '@ionic/react';

export interface StatusAction {
    label: string;
    onClick: () => void;
}

export default function StatusMessage({ kind, title, message, actions = [], compact = false }: {
    kind: 'loading' | 'error' | 'info';
    title: string;
    message?: string;
    actions?: StatusAction[];
    compact?: boolean;
}) {
    return (
        <section className={`status-message status-${kind}${compact ? " status-compact" : ""}`}>
            <div role={kind === 'error' ? 'alert' : 'status'}>
                {kind === 'loading' && <IonSpinner aria-hidden="true" />}
                {compact ? <span>{title}</span> : <h2>{title}</h2>}
                {message && <p>{message}</p>}
            </div>
            {actions.map(action => (
                <IonButton key={action.label} onClick={action.onClick}>{action.label}</IonButton>
            ))}
        </section>
    );
}
