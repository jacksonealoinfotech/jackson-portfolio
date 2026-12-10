import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Zero-pads an index: 0 → "01" */
export const pad = (n: number, size = 2) => String(n).padStart(size, '0');
