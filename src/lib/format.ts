const pad = (n: number) => String(n).padStart(2, '0');

export const inr = (n: number) => `₹ ${Math.round(n).toLocaleString('en-IN')}`;

/** addMonth("2026-10", 2) -> "2026-12" */
export function addMonth(key: string, n: number): string {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

export function monthLabel(key: string, short = false): string {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(
    'en-IN',
    short ? { month: 'short' } : { month: 'long', year: 'numeric' },
  );
}

/** How many months `key` is after `startKey` (can be negative). */
export function monthIndex(startKey: string, key: string): number {
  return (
    (Number(key.slice(0, 4)) - Number(startKey.slice(0, 4))) * 12 +
    (Number(key.slice(5, 7)) - Number(startKey.slice(5, 7)))
  );
}

export function shortDate(date: string): string {
  return new Date(`${date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function lastDayOfMonth(key: string): string {
  const [y, m] = key.split('-').map(Number);
  return `${key}-${pad(new Date(y, m, 0).getDate())}`;
}
