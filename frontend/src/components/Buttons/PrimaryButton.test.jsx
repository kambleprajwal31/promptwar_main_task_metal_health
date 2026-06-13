import { render, screen, fireEvent } from '@testing-library/react';
import PrimaryButton from './PrimaryButton';

describe('PrimaryButton', () => {
  test('renders button with text', () => {
    render(<PrimaryButton text="Click Me" />);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<PrimaryButton text="Click Me" onClick={handleClick} />);
    fireEvent.click(screen.getByText('Click Me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('is disabled when disabled prop is true', () => {
    render(<PrimaryButton text="Disabled" disabled={true} />);
    expect(screen.getByText('Disabled')).toBeDisabled();
  });

  test('shows loading text when loading prop is true', () => {
    render(<PrimaryButton text="Submit" loading={true} />);
    expect(screen.getByText('Please wait...')).toBeInTheDocument();
  });

  test('has accessible aria-label', () => {
    render(<PrimaryButton text="Log Mood" ariaLabel="Log your current mood" />);
    const button = screen.getByLabelText('Log your current mood');
    expect(button).toBeInTheDocument();
  });
});
