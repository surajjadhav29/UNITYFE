import type { BudgetRange, Car } from '../types/car.types';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatKilometres(km: number): string {
  return `${new Intl.NumberFormat('en-IN').format(km)} km`;
}

/** Rough indicative EMI for card display (not a finance offer). */
export function formatEmiFromPrice(price: number): string {
  const months = 60;
  const emi = Math.round((price / months) * 1.1);
  return `${formatINR(emi)}/mo`;
}

/** EMI amount only — for Cars24-style card row (e.g. 14,211). */
export function formatEmiAmount(price: number): number {
  const months = 60;
  return Math.round((price / months) * 1.1);
}

export function formatEmiPerMonthLabel(price: number): string {
  const emi = formatEmiAmount(price);
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(emi)}/m`;
}

/** Listing price in lakh with two decimals — Cars24-style. */
export function formatPriceLakh(price: number): string {
  const lakhs = price / 100_000;
  return `₹${lakhs.toFixed(2)} lakh`;
}

/** Strikethrough reference — illustrative markdown vs current ask. */
export function formatListPriceLakh(price: number): string {
  const bump = Math.max(10_000, Math.round(price * 0.015));
  const list = Math.ceil((price + bump) / 10_000) * 10_000;
  const lakhs = list / 100_000;
  return `₹${lakhs.toFixed(2)}L`;
}

export function transmissionShort(t: Car['transmission']): string {
  return t === 'Automatic' ? 'Auto' : 'Manual';
}

export function matchesBudget(car: Car, budget: BudgetRange): boolean {
  switch (budget) {
    case 'under-5':
      return car.price < 500000;
    case '5-10':
      return car.price >= 500000 && car.price < 1000000;
    case '10-15':
      return car.price >= 1000000 && car.price < 1500000;
    case '15-plus':
      return car.price >= 1500000;
    default:
      return true;
  }
}
