import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import { MOCK_PLAN } from '../data/mock';
import { sumBy } from '../lib/budget';
import { addMonth, inr, monthLabel } from '../lib/format';
import type { ItemType, PlanItem } from '../types';

const LENGTHS = [1, 2, 3, 6, 12];
const lengthLabel = (n: number) => (n === 12 ? '1 year' : `${n} ${n > 1 ? 'months' : 'month'}`);
const uid = () => Math.random().toString(36).slice(2, 9);

interface RowsProps {
  items: PlanItem[];
  onChange: (id: string, patch: Partial<PlanItem>) => void;
  onRemove: (id: string) => void;
}

function Rows({ items, onChange, onRemove }: RowsProps) {
  return (
    <>
      {items.map((i) => (
        <div key={i.id} className="mb-2 grid grid-cols-[1fr_104px_44px] gap-2">
          <input
            aria-label="Name"
            placeholder="Name"
            value={i.name}
            onChange={(e) => onChange(i.id, { name: e.target.value })}
            className="input min-w-0"
          />
          <input
            aria-label="Amount per month"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="0"
            value={i.amt || ''}
            onChange={(e) => onChange(i.id, { amt: Math.max(0, Number(e.target.value) || 0) })}
            className="input min-w-0"
          />
          <button
            type="button"
            aria-label={`Remove ${i.name || 'line'}`}
            onClick={() => onRemove(i.id)}
            className="rounded-[10px] border border-edge bg-surface text-xl text-bad"
          >
            ×
          </button>
        </div>
      ))}
    </>
  );
}

export default function Plan() {
  const navigate = useNavigate();
  const [months, setMonths] = useState(MOCK_PLAN.months);
  const [start, setStart] = useState(MOCK_PLAN.start);
  const [income, setIncome] = useState(MOCK_PLAN.income);
  const [items, setItems] = useState<PlanItem[]>(MOCK_PLAN.items);

  const ofType = (t: ItemType) => items.filter((i) => i.type === t);
  const savings = sumBy(ofType('sav'));
  const expenses = sumBy(ofType('exp'));
  const unallocated = income - savings - expenses;

  const change = (id: string, patch: Partial<PlanItem>) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const add = (type: ItemType) => setItems((prev) => [...prev, { id: uid(), name: '', type, amt: 0 }]);

  return (
    <>
      <h1 className="mb-1 mt-2 text-2xl font-bold">Edit budget plan</h1>
      <p className="mb-3 text-mut">
        Start with income, then savings, then your other expenses. These limits repeat every month of the plan.
      </p>

      <div className="grid gap-3">
        <Card>
          <h2 className="mb-2.5 font-semibold">1 · Plan length</h2>
          <div role="group" aria-label="Plan length" className="flex flex-wrap gap-2">
            {LENGTHS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={months === n}
                onClick={() => setMonths(n)}
                className={`min-h-11 flex-auto rounded-[10px] border px-3 text-sm font-semibold ${
                  months === n ? 'border-ac bg-ac text-onac' : 'border-edge bg-surface text-ink'
                }`}
              >
                {lengthLabel(n)}
              </button>
            ))}
          </div>
          <label htmlFor="start" className="mt-3 block text-sm text-mut">
            Starts in
          </label>
          <input
            id="start"
            type="month"
            value={start}
            onChange={(e) => /^\d{4}-\d{2}$/.test(e.target.value) && setStart(e.target.value)}
            className="input mt-1.5"
          />
          <p className="mt-2.5 text-[13px] text-mut">
            {monthLabel(start)} to {monthLabel(addMonth(start, months - 1))}
          </p>
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">2 · Monthly income</h2>
          <label htmlFor="income" className="block text-sm text-mut">
            Income per month (₹)
          </label>
          <input
            id="income"
            type="number"
            inputMode="numeric"
            min={0}
            value={income || ''}
            placeholder="0"
            onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))}
            className="input mt-1.5"
          />
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">3 · Savings</h2>
          <Rows items={ofType('sav')} onChange={change} onRemove={remove} />
          <button type="button" className="btn btn-ghost" onClick={() => add('sav')}>
            + Add savings goal
          </button>
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">4 · Other expenses</h2>
          <Rows items={ofType('exp')} onChange={change} onRemove={remove} />
          <button type="button" className="btn btn-ghost" onClick={() => add('exp')}>
            + Add expense
          </button>
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">Monthly summary</h2>
          <div className="flex justify-between py-0.5">
            <span>Income</span>
            <b>{inr(income)}</b>
          </div>
          <div className="flex justify-between py-0.5">
            <span>Savings</span>
            <b>{inr(savings)}</b>
          </div>
          <div className="flex justify-between py-0.5">
            <span>Other expenses</span>
            <b>{inr(expenses)}</b>
          </div>
          <div className={`flex justify-between py-0.5 font-semibold ${unallocated < 0 ? 'text-bad' : 'text-ac'}`}>
            <span>{unallocated < 0 ? 'Over-allocated by' : 'Left unallocated'}</span>
            <span>{inr(Math.abs(unallocated))}</span>
          </div>
        </Card>
      </div>

      {unallocated < 0 && (
        <p role="alert" className="mt-2 text-bad">
          Savings plus expenses are more than your income.
        </p>
      )}
      <button
        type="button"
        className="btn disabled:opacity-50"
        disabled={unallocated < 0 || income <= 0}
        onClick={() => navigate('/dashboard')} // TODO: save the plan (slice / API), then navigate
      >
        Save plan
      </button>
    </>
  );
}
