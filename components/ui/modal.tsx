'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  'aria-label': string;
}

/**
 * Base modal primitive backing Lightbox and any future dialog content.
 * No animation library dependency — open/close transitions are plain CSS
 * (per the "CSS for hover/mount-state, Framer Motion for scroll" rule
 * once Motion Infrastructure exists; this predates that milestone so it
 * stays CSS-only for now, which is also the more robust default for a
 * dialog's open/close state).
 *
 * Non-negotiable accessibility behavior (architecture review §16.6):
 * - Traps focus while open.
 * - Restores focus to the trigger element on close.
 * - Closes on Escape and on backdrop click.
 * - Body scroll is locked while open.
 */
export function Modal({ open, onClose, children, className, 'aria-label': ariaLabel }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialogNode = dialogRef.current;
    dialogNode?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogNode) return;

      const focusable = dialogNode.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[180] flex items-center justify-center p-4">
      <div
        className="bg-bg/80 absolute inset-0 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        tabIndex={-1}
        className={cn(
          'bg-surface border-border rounded-card shadow-soft relative max-h-[90vh] max-w-3xl overflow-auto border p-6 focus:outline-none',
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
