export type ItemType = 'sav' | 'exp';
export type Status = 'ok' | 'warn' | 'bad';

export interface PlanItem {
  id: string;
  name: string;
  type: ItemType;
  amt: number;
}

export interface Plan {
  months: number;
  /** First month of the plan, "YYYY-MM". */
  start: string;
  income: number;
  items: PlanItem[];
}

export interface Tx {
  id: string;
  /** "YYYY-MM-DD" */
  date: string;
  /** PlanItem id (expense category or savings goal). */
  cat: string;
  note: string;
  amt: number;
}
