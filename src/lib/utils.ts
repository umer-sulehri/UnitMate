// src/lib/utils.ts

export function formatNumber(value: number, maxDecimals: number = 8): string {
  if (isNaN(value) || !isFinite(value)) return "—";
  if (value === 0) return "0";

  const abs = Math.abs(value);

  // Very large or very small: use exponential
  if (abs >= 1e15 || (abs < 1e-6 && abs > 0)) {
    return value.toExponential(4);
  }

  // Trim trailing zeros up to maxDecimals
  const str = value.toPrecision(10);
  const num = parseFloat(str);

  if (Number.isInteger(num)) return num.toLocaleString();

  // Round to maxDecimals
  const rounded = parseFloat(num.toFixed(maxDecimals));
  return rounded.toLocaleString(undefined, {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: 0,
  });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function debounce<T extends (...args: unknown[]) => unknown>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>;
  return ((...args: unknown[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  }) as T;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}
