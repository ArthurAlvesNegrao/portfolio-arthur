import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Tabs } from '@/components/ui/tabs';

const tabs = [
  { id: 'a', label: 'Tab A' },
  { id: 'b', label: 'Tab B' },
  { id: 'c', label: 'Tab C' },
] as const;

describe('Tabs', () => {
  it('renders the first tab as active by default', () => {
    render(<Tabs tabs={[...tabs]}>{(active) => <div>Panel: {active}</div>}</Tabs>);
    expect(screen.getByText('Panel: a')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tab A' })).toHaveAttribute('aria-selected', 'true');
  });

  it('switches panel on click', async () => {
    render(<Tabs tabs={[...tabs]}>{(active) => <div>Panel: {active}</div>}</Tabs>);
    await userEvent.click(screen.getByRole('tab', { name: 'Tab B' }));
    expect(screen.getByText('Panel: b')).toBeInTheDocument();
  });

  it('navigates with ArrowRight/ArrowLeft', async () => {
    render(<Tabs tabs={[...tabs]}>{(active) => <div>Panel: {active}</div>}</Tabs>);
    const firstTab = screen.getByRole('tab', { name: 'Tab A' });
    firstTab.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByText('Panel: b')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByText('Panel: a')).toBeInTheDocument();
  });

  it('respects a controlled value', () => {
    render(
      <Tabs tabs={[...tabs]} value="c">
        {(active) => <div>Panel: {active}</div>}
      </Tabs>,
    );
    expect(screen.getByText('Panel: c')).toBeInTheDocument();
  });
});
