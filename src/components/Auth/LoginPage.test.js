import { fireEvent, render, screen } from '@testing-library/react';
import LoginPage from './LoginPage';

test('organization choices are keyboard-accessible buttons', () => {
  const onLogin = jest.fn();
  render(<LoginPage onLogin={onLogin} />);
  const bank = screen.getByRole('button', { name: /banking & financial institution/i });
  fireEvent.click(bank);
  expect(onLogin).toHaveBeenCalledWith(expect.objectContaining({ userType: 'bank' }));
});
