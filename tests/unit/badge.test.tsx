import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from '@/components/ui/badge';

describe('Badge', () => {
  it('renders its label', () => {
    render(<Badge>Python</Badge>);
    expect(screen.getByText('Python')).toBeInTheDocument();
  });

  it('applies the default variant by default', () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText('Default')).toHaveClass('bg-surface');
  });

  it('applies status variant classes', () => {
    render(<Badge variant="danger">Danger</Badge>);
    expect(screen.getByText('Danger')).toHaveClass('text-danger');
  });
});
