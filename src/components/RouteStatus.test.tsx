import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import RouteStatus from './RouteStatus';

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));
vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('@ionic/react', () => ({
    IonButton: ({ children, onClick }: { children: ReactNode; onClick: () => void }) => <button onClick={onClick}>{children}</button>,
    IonSpinner: () => <span aria-hidden="true" />,
}));

describe('RouteStatus', () => {
    it('announces loading without a recovery button', () => {
        render(<RouteStatus kind="loading" />);
        expect(screen.getByRole('status')).toHaveTextContent('Loading note');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
    it.each([
        ['missing', 'Note not found', 'status'],
        ['error', 'Unable to load note', 'alert'],
        ['notFound', 'Page not found', 'status'],
    ] as const)('renders %s and replaces history on recovery', (kind, title, role) => {
        navigate.mockClear();
        render(<RouteStatus kind={kind} />);
        expect(screen.getByRole(role)).toHaveTextContent(title);
        fireEvent.click(screen.getByRole('button', { name: 'Return to Notes' }));
        expect(navigate).toHaveBeenCalledWith('/notes', { replace: true });
    });
    it('offers retry without navigating when supplied', () => {
        navigate.mockClear();
        const retry = vi.fn();
        render(<RouteStatus kind="error" onRetry={retry} />);
        fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
        expect(retry).toHaveBeenCalledTimes(1);
        expect(navigate).not.toHaveBeenCalled();
    });
});
