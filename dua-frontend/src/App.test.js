import { render, screen } from '@testing-library/react';
import App from './App';

test('renders brand name on landing page', () => {
  render(<App />);
  const brandElements = screen.getAllByText(/Dua/i);
  expect(brandElements.length).toBeGreaterThan(0);
});
