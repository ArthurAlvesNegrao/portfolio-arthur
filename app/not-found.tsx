import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/shared/section';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center pt-24">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10" />
      <Container>
        <p className="text-fg-muted font-mono text-xs tracking-[0.2em] uppercase">
          Error 404 · Open circuit
        </p>
        <h1 className="text-fg mt-4 text-5xl font-extrabold tracking-tight md:text-7xl">
          Page not found.
        </h1>
        <p className="text-fg-secondary mt-6 max-w-lg text-lg">
          This trace doesn&apos;t connect anywhere. The page may have moved.
        </p>
        <div className="mt-10">
          <ButtonLink href="/">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
