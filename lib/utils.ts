import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("en-US")} د.ج`;
}

export function formatNumber(num: number): string {
  return num.toLocaleString("en-US");
}
