import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import EmptyState from './EmptyState';
describe('EmptyState', () => {
  it('renders the standard message', () => { render(<EmptyState message="No notes" />); expect(screen.getByText('No notes')).toBeInTheDocument(); });
  it('renders the editor message', () => { render(<EmptyState editor message="Select a note" />); expect(screen.getByText('Select a note')).toBeInTheDocument(); });
});
