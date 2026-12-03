import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Joins class names and lets the last Tailwind class win (the helper every shadcn-style library expects). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
