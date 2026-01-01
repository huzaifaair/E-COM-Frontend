import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import NeonButton from './NeonButton';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
}));

// Mock GlowEffect
jest.mock('../effects/GlowEffect', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('NeonButton', () => {
  it('renders with children', () => {
    render(<NeonButton>Click me</NeonButton>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<NeonButton onClick={handleClick}>Click me</NeonButton>);
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies glow styles for blue color', () => {
    render(<NeonButton glowColor="blue">Click me</NeonButton>);
    const button = screen.getByText('Click me');
    expect(button).toHaveStyle('box-shadow: 0 0 5px var(--neon-blue), 0 0 10px var(--neon-blue), 0 0 15px var(--neon-blue), 0 0 20px var(--neon-blue)');
  });

  it('is disabled when disabled prop is true', () => {
    render(<NeonButton disabled>Click me</NeonButton>);
    const button = screen.getByText('Click me');
    expect(button).toBeDisabled();
  });
});