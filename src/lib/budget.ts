import type { Plan, Status, Tx } from '../types';
import { monthIndex } from './format';

export const statusOf = (pct: number): Status => (pct >= 100 ? 'bad' : pct >= 75 ? 'warn' : 'ok');

export const statusLabel: Record<Status, string> = {
  ok: 'On track',
  warn: 'Near limit',
  bad: 'Over budget',
};

export const sumBy = (items: { amt: number }[]) => items.reduce((s, i) => s + i.amt, 0);

export const monthTx = (tx: Tx[], key: string) => tx.filter((t) => t.date.startsWith(key));

export const categorySpend = (tx: Tx[], key: string, catId: string) =>
  sumBy(monthTx(tx, key).filter((t) => t.cat === catId));

/** Index (within the plan) of the month that contains `today`, clamped to the plan. */
export const currentIndex = (plan: Plan, today: string) =>
  Math.min(Math.max(monthIndex(plan.start, today.slice(0, 7)), 0), plan.months - 1);

export function monthStats(plan: Plan, tx: Tx[], key: string) {
  const T = monthTx(tx, key);
  const sav = plan.items.filter((i) => i.type === 'sav');
  const exp = plan.items.filter((i) => i.type === 'exp');
  const savIds = sav.map((i) => i.id);
  const budget = sumBy(exp);
  const spent = sumBy(T.filter((t) => !savIds.includes(t.cat)));
  const target = sumBy(sav);
  const saved = sumBy(T.filter((t) => savIds.includes(t.cat)));
  const pct = budget ? (spent / budget) * 100 : 0;
  return { budget, spent, target, saved, pct, status: statusOf(pct), hasData: spent > 0 || saved > 0 };
}
