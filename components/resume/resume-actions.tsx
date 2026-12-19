'use client';

import { useState } from 'react';
import { Check, Download, Link2, Printer, Share2 } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';

export interface ResumeActionsProps {
  title: string;
  /** PDF resume — the download button only renders once the file exists. */
  pdfHref?: string;
}

/** Print / copy link / share / download (spec Chapter 5 "Action Buttons"). */
export function ResumeActions({ title, pdfHref }: ResumeActionsProps) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setMessage('Link copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setMessage('Could not copy automatically — copy the address bar instead.');
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        /* dismissed */
      }
    } else {
      await copy();
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      {pdfHref ? (
        <ButtonLink href={pdfHref} download size="sm" className="animate-soft-pulse">
          <Download aria-hidden="true" className="h-4 w-4" /> Download PDF
        </ButtonLink>
      ) : null}
      <Button variant={pdfHref ? 'secondary' : 'primary'} size="sm" onClick={() => window.print()}>
        <Printer aria-hidden="true" className="h-4 w-4" /> Print / Save as PDF
      </Button>
      <Button variant="secondary" size="sm" onClick={copy}>
        {copied ? (
          <Check aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Link2 aria-hidden="true" className="h-4 w-4" />
        )}
        {copied ? 'Copied' : 'Copy link'}
      </Button>
      <Button variant="secondary" size="sm" onClick={share}>
        <Share2 aria-hidden="true" className="h-4 w-4" /> Share
      </Button>
      <p aria-live="polite" className="sr-only">
        {message}
      </p>
    </div>
  );
}
