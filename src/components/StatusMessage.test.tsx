import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
vi.mock('@ionic/react', () => ({
    IonButton: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <button onClick={onClick}>{children}</button>,
    IonSpinner: () => <span aria-hidden="true" />,
}));
import StatusMessage from './StatusMessage';
describe('StatusMessage', () => {
    it('announces loading', () => {
        render(<StatusMessage kind="loading" title="Loading" />);
        expect(screen.getByRole('status')).toHaveTextContent('Loading');
    });
    it('announces errors and invokes actions', () => {
        const action = vi.fn();
        render(<StatusMessage kind="error" title="Failed" message="Retry" actions={[{ label: 'Try Again', onClick: action }]} />);
        expect(screen.getByRole('alert')).toHaveTextContent('Failed');
        fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
        expect(action).toHaveBeenCalledTimes(1);
    });
});
