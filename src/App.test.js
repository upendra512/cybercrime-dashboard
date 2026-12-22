import { render, screen } from '@testing-library/react';
jest.mock('@vercel/analytics/react', () => ({ Analytics: () => null }), { virtual: true });
jest.mock('./components/Dashboard/MainDashboard', () => () => null);
import App from './App';

test('renders the organization selection portal', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /cybercrime intelligence portal/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button')).toHaveLength(4);
});
