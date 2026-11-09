import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type Company = 'Company A' | 'Company B';

export function companyLabel(company: Company | null | undefined): string {
  return company ?? '';
}
