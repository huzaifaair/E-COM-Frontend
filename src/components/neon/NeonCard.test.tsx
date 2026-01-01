import React from 'react';
import { render, screen } from '@testing-library/react';
import NeonCard from './NeonCard';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

// Mock GlowEffect
jest.mock('../effects/GlowEffect', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('NeonCard', () => {
  it('renders children content', () => {
    render(<NeonCard><p>Card content</p></NeonCard>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('applies border glow for blue color', () => {
    render(<NeonCard borderColor="blue"><p>Content</p></NeonCard>);
    const card = screen.getByText('Content').parentElement;
    expect(card).toHaveStyle('box-shadow: 0 0 5px var(--neon-blue), 0 0 10px var(--neon-blue), 0 0 15px var(--neon-blue)');
  });

  it('applies inner glow when innerGlow is true', () => {
    render(<NeonCard borderColor="blue" innerGlow><p>Content</p></NeonCard>);
    const card = screen.getByText('Content').parentElement;
    expect(card).toHaveStyle('box-shadow: 0 0 5px var(--neon-blue), 0 0 10px var(--neon-blue), 0 0 15px var(--neon-blue), inset 0 0 10px var(--neon-blue)');
  });
});