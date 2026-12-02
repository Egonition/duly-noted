import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ErrorMessage from './ErrorMessage';
describe('ErrorMessage', () => {
  it('announces an error as an alert', () => { render(<ErrorMessage message="Offline" />); expect(screen.getByRole('alert')).toHaveTextContent('Offline'); });
  it('renders nothing when empty', () => { const { container } = render(<ErrorMessage message="" />); expect(container).toBeEmptyDOMElement(); });
});
