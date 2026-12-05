import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Field from '../components/Field';
import { MOCK_PLAN as plan, MOCK_TX, TODAY } from '../data/mock';
import { monthTx, sumBy } from '../lib/budget';
import { addMonth, inr, lastDayOfMonth } from '../lib/format';

export default function AddTransaction() {
  const navigate = useNavigate();
  const expenses = plan.items.filter((i) => i.type === 'exp');
  const savings = plan.items.filter((i) => i.type === 'sav');

  const [amount, setAmount] = useState('');
  const [cat, setCat] = useState(expenses[0].id);
  const [date, setDate] = useState(TODAY);
  const [note, setNote] = useState('');

  const item = plan.items.find((i) => i.id === cat);
  const used = item ? sumBy(monthTx(MOCK_TX, date.slice(0, 7)).filter((t) => t.cat === cat)) : 0;
  const amt = Number(amount) || 0;
  const remaining = item ? item.amt - used : 0;
  const after = remaining - amt;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/dashboard'); // TODO: dispatch addTransaction / call the API, then navigate
  };

  return (
    <>
      <h1 className="mb-3 mt-2 text-2xl font-bold">Add transaction</h1>
      <Card>
        <form onSubmit={onSubmit}>
          <Field
            id="amount"
            label="Amount (₹)"
            type="number"
            inputMode="decimal"
            min={1}
            step="any"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <div className="mt-3">
            <label htmlFor="category" className="text-sm text-mut">
              Category
            </label>
            <select id="category" value={cat} onChange={(e) => setCat(e.target.value)} className="input mt-1.5">
              <optgroup label="Expenses">
                {expenses.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Savings">
                {savings.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          <Field
            id="date"
            label="Date"
            type="date"
            min={`${plan.start}-01`}
            max={lastDayOfMonth(addMonth(plan.start, plan.months - 1))}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <Field
            id="note"
            label="Note (optional)"
            maxLength={60}
            placeholder="e.g. Swiggy dinner"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          {item && (
            <p className={`mt-3 text-[13px] ${item.type === 'exp' && amt && after < 0 ? 'font-semibold text-bad' : 'text-mut'}`}>
              {item.type === 'sav'
                ? `${item.name}: ${inr(used)} of ${inr(item.amt)} saved this month`
                : `${item.name}: ${inr(remaining)} left this month${amt ? ` · ${inr(after)} after this` : ''}`}
            </p>
          )}

          <button className="btn">Save transaction</button>
          <Link to="/dashboard" className="btn btn-ghost">
            Cancel
          </Link>
        </form>
      </Card>
    </>
  );
}
