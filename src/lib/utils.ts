import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
  }).format(price);
};

export const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  pending: { text: '#EA580C', bg: '#FFF7ED' },
  accepted: { text: '#2563EB', bg: '#EFF6FF' },
  picked_up: { text: '#7C3AED', bg: '#F5F3FF' },
  in_progress: { text: '#0891B2', bg: '#ECFEFF' },
  completed: { text: '#16A34A', bg: '#F0FDF4' },
  cancelled: { text: '#DC2626', bg: '#FEF2F2' },
};
