import { render } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the main app container', () => {
  const { baseElement } = render(<App />);
  expect(baseElement).toBeDefined();
});
