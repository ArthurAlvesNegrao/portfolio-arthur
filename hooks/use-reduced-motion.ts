'use client';

import { useMediaQuery } from './use-media-query';

/**
 * True when the visitor asked the OS to reduce motion. Canvas, cursor and
 * parallax effects read this directly; Framer Motion components get the
 * same behavior from <MotionConfig reducedMotion="user"> in MotionProvider.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** Fine pointer (mouse/trackpad) and hover support — i.e. not a touch screen. */
export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}
