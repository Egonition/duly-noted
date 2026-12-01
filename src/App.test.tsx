import { render, screen, within, waitFor } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the main app container', async () => {
    window.history.replaceState(null, '', '/');

    const { baseElement } = render(<App />);

    expect(
        baseElement.querySelector('ion-app')
    ).toBeInTheDocument();

    const tabBar = await screen.findByRole('tablist');

    expect(within(tabBar).getByText('Notes')).toBeInTheDocument();
    expect(within(tabBar).getByText('Edit')).toBeInTheDocument();
    expect(within(tabBar).getByText('Archived')).toBeInTheDocument();

    await waitFor(() => {
        expect(window.location.pathname).toBe('/tab1');
        expect(tabBar).toHaveAttribute('selected-tab', 'tab1');
    });
});