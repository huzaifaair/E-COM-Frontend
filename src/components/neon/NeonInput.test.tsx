import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import NeonInput from './NeonInput';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    input: ({ children, ...props }: any) => <input {...props} />,
  },
}));

describe('NeonInput', () => {
  it('renders with placeholder', () => {
    render(<NeonInput placeholder="Enter text" />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toBeInTheDocument();
  });

  it('calls onChange when value changes', () => {
    const handleChange = jest.fn();
    render(<NeonInput onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('applies focus glow when focused', () => {
    render(<NeonInput neonColor="blue" glowOnFocus />);
    const input = screen.getByRole('textbox');
    fireEvent.focus(input);
    // Since we mocked motion.input to input, and the style is applied via style prop
    // But in test, we can check if the input has the style
    // However, since it's inline style, it might be hard. Perhaps check the boxShadow
    expect(input).toHaveStyle('box-shadow: 0 0 10px var(--neon-blue), 0 0 20px var(--neon-blue), 0 0 30px var(--neon-blue)');
  });

  it('renders label when provided', () => {
    render(<NeonInput label="Username" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
  });
});