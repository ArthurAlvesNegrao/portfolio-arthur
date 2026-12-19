'use client';

import dynamic from 'next/dynamic';
import { useIntersectionOnce } from '@/hooks/use-intersection-once';
import type { ContactFormProps } from './contact-form';

// Client-only and requested on demand: the form's dependencies (React Hook
// Form + Zod, ~400 KB unminified) are fetched only when the Contact section
// approaches the viewport — never as part of the Home page's initial load
// (architecture review §16.5; measured with Lighthouse, see CHANGELOG).
const ContactForm = dynamic(() => import('./contact-form').then((mod) => mod.ContactForm), {
  ssr: false,
  loading: () => <FormSkeleton />,
});

function FormSkeleton() {
  return (
    <div className="border-border bg-surface/40 rounded-card h-[440px] border" aria-hidden="true" />
  );
}

export function LazyContactForm(props: ContactFormProps) {
  const [ref, near] = useIntersectionOnce<HTMLDivElement>({
    rootMargin: '600px 0px',
    threshold: 0,
  });
  return <div ref={ref}>{near ? <ContactForm {...props} /> : <FormSkeleton />}</div>;
}
