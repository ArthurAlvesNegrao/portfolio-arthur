import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names, resolving Tailwind class conflicts (e.g. a later
 * `p-4` overriding an earlier `p-2`) rather than concatenating both.
 * Every component in components/ui/* and components/shared/* uses this
 * instead of template-string class concatenation.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
