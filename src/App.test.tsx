import { render, screen, within, waitFor } from '@testing-library/react';
import { test, expect, vi } from 'vitest';
import App from './App';
import { NoteContext } from './context/NoteContext';
import { makeNoteContext } from './stories/noteFixtures';
import type { ReactNode } from 'react';

vi.mock('./context/NoteProvider', () => ({
    NoteProvider: ({ children }: { children: ReactNode }) => (
        <NoteContext.Provider value={makeNoteContext()}>{children}</NoteContext.Provider>
    ),
}));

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
        expect(window.location.pathname).toBe('/notes');
        expect(tabBar).toHaveAttribute('selected-tab', 'notes');
    });
});

test.each([
    ['/tab1', '/notes'],
    ['/tab2', '/editor/new'],
    ['/tab2/example-id', '/editor/example-id'],
    ['/tab3', '/archived'],
    ['/editor', '/editor/new'],
])('redirects %s to %s', async (from, to) => {
    window.history.replaceState(null, '', from);
    render(<App />);
    await waitFor(() => expect(window.location.pathname).toBe(to));
});

test.each(['/unknown-page', '/editor/new/extra'])('shows not found for %s', async (path) => {
    window.history.replaceState(null, '', path);
    render(<App />);
    expect(await screen.findByRole('status')).toHaveTextContent('Page not found');
});
