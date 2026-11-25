import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type Company = 'Company A' | 'Company B';

// Noms réels affichés dans le texte des questions ({PARTNER} / {COMPANY})
export const COMPANY_NAMES: Record<Company, string> = {
  'Company A': 'Prodeval',
  'Company B': 'Aventech',
};

export function companyLabel(company: Company | null | undefined): string {
  return company ?? '';
}
