'use client';

import { useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/section';

/**
 * Error boundary for every route (architecture review §16.4). Logs to the
 * console (and analytics, if configured) and offers a retry instead of a
 * blank page.
 */
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', 'exception', { description: error.message, fatal: false });
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center pt-24">
      <Container>
        <p className="text-fg-muted font-mono text-xs tracking-[0.2em] uppercase">
          Unexpected error
        </p>
        <h1 className="text-fg mt-4 text-4xl font-bold tracking-tight">
          Something went wrong on this page.
        </h1>
        <div className="mt-8">
          <Button onClick={reset}>
            <RotateCcw aria-hidden="true" className="h-4 w-4" /> Try again
          </Button>
        </div>
      </Container>
    </section>
  );
}
