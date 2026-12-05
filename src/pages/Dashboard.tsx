import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import CategoryRow from '../components/CategoryRow';
import HistoryChart from '../components/HistoryChart';
import MonthNav from '../components/MonthNav';
import ProgressBar from '../components/ProgressBar';
import StatusPill from '../components/StatusPill';
import TxRow from '../components/TxRow';
import { MOCK_PLAN as plan, MOCK_TX as txs, TODAY } from '../data/mock';
import { categorySpend, currentIndex, monthStats, monthTx, statusLabel, sumBy } from '../lib/budget';
import { addMonth, inr, monthLabel } from '../lib/format';
import { toneText } from '../lib/ui';

const RANGES = [
  { n: 3, label: 'Last 3 months' },
  { n: 6, label: 'Last 6 months' },
  { n: 0, label: 'Whole plan' },
];

const segBase = 'min-h-11 flex-auto rounded-[10px] border px-3 text-sm font-semibold';

export default function Dashboard() {
  const [mi, setMi] = useState(() => currentIndex(plan, TODAY));
  const [range, setRange] = useState(3);

  const key = addMonth(plan.start, mi);
  const s = monthStats(plan, txs, key);
  const left = s.budget - s.spent;
  const isCurrent = key === TODAY.slice(0, 7);
  const [y, m] = key.split('-').map(Number);
  const daysLeft = new Date(y, m, 0).getDate() - Number(TODAY.slice(8)) + 1;
  const expenses = plan.items.filter((i) => i.type === 'exp');
  const recent = [...monthTx(txs, key)].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  // History: months of the plan up to the one being viewed.
  const from = range ? Math.max(0, mi - range + 1) : 0;
  const history = Array.from({ length: mi - from + 1 }, (_, j) => {
    const k = addMonth(plan.start, from + j);
    return { index: from + j, key: k, ...monthStats(plan, txs, k) };
  });
  const active = history.filter((h) => h.hasData);
  const onBudget = active.filter((h) => h.pct < 100).length;
  const average = active.length ? sumBy(active.map((h) => ({ amt: h.spent }))) / active.length : 0;
  const savingsPct = s.target ? (s.saved / s.target) * 100 : 0;

  return (
    <>
      <MonthNav
        label={monthLabel(key)}
        sub={`Month ${mi + 1} of ${plan.months}`}
        canPrev={mi > 0}
        canNext={mi < plan.months - 1}
        onPrev={() => setMi(mi - 1)}
        onNext={() => setMi(mi + 1)}
      />

      <div className="grid gap-3 md:grid-cols-2">
        <Card className="md:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-mut">Left to spend</span>
            <StatusPill status={s.status} />
          </div>
          <div className="mb-2.5 mt-1 text-4xl font-bold">{left < 0 ? `−${inr(-left)} over` : inr(left)}</div>
          <ProgressBar pct={s.pct} status={s.status} label="Share of monthly budget spent" />
          <div className="mt-2 flex justify-between text-[13px] text-mut">
            <span>
              {inr(s.spent)} spent of {inr(s.budget)}
            </span>
            <span>{Math.round(s.pct)}%</span>
          </div>
          {isCurrent && left > 0 && (
            <div className="mt-3 flex justify-between border-t border-line pt-3">
              <span>Safe to spend per day</span>
              <b>{inr(left / daysLeft)}</b>
            </div>
          )}
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">Savings this month</h2>
          {s.target > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <b>{inr(s.saved)}</b>
                <span className="text-[13px] text-mut">goal {inr(s.target)}</span>
              </div>
              <ProgressBar pct={savingsPct} label="Savings goal progress" />
            </>
          ) : (
            <p className="text-mut">No savings goal in your plan.</p>
          )}
        </Card>

        <Card>
          <h2 className="mb-2.5 font-semibold">Monthly plan</h2>
          <div className="flex justify-between py-0.5">
            <span>Income</span>
            <b>{inr(plan.income)}</b>
          </div>
          <div className="flex justify-between py-0.5">
            <span>Savings goal</span>
            <b>{inr(s.target)}</b>
          </div>
          <div className="flex justify-between py-0.5">
            <span>Expense budget</span>
            <b>{inr(s.budget)}</b>
          </div>
        </Card>

        <Card className="md:col-span-2">
          <h2 className="mb-2.5 font-semibold">Where it went</h2>
          {expenses.map((i) => (
            <CategoryRow key={i.id} name={i.name} spent={categorySpend(txs, key, i.id)} limit={i.amt} />
          ))}
        </Card>

        <Card className="md:col-span-2">
          <h2 className="mb-2.5 font-semibold">History</h2>
          <div role="group" aria-label="History range" className="flex flex-wrap gap-2">
            {RANGES.map((r) => (
              <button
                key={r.n}
                type="button"
                aria-pressed={range === r.n}
                onClick={() => setRange(r.n)}
                className={`${segBase} ${
                  range === r.n ? 'border-ac bg-ac text-onac' : 'border-edge bg-surface text-ink'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-[13px] text-mut">
            {active.length
              ? `On budget in ${onBudget} of ${active.length} month${active.length > 1 ? 's' : ''}. Average spent ${inr(average)} a month.`
              : 'No transactions recorded in this range yet.'}
          </p>
          <HistoryChart
            points={history.map((h) => ({
              key: h.key,
              label: monthLabel(h.key, true),
              budget: h.budget,
              spent: h.spent,
              status: h.status,
            }))}
          />
          <div className="mb-1 mt-1.5 flex flex-wrap gap-x-3.5 gap-y-1 text-[13px] text-mut">
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm border-[1.5px] border-edge" />Budget</span>
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-ac" />Spent, on track</span>
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-warn" />Near limit</span>
            <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-bad" />Over budget</span>
          </div>
          {[...history].reverse().map((h) => (
            <button
              key={h.key}
              type="button"
              onClick={() => {
                setMi(h.index);
                window.scrollTo(0, 0);
              }}
              className="flex min-h-14 w-full items-center justify-between gap-3 border-t border-line py-2 text-left"
            >
              <span>
                <b>{monthLabel(h.key)}</b>
                <span className="block text-[13px] text-mut">
                  {h.target ? `Saved ${inr(h.saved)} of ${inr(h.target)}` : 'No savings goal'}
                </span>
              </span>
              <span className="text-right">
                <span className={`block text-[13px] ${h.status === 'ok' ? 'text-mut' : `font-semibold ${toneText[h.status]}`}`}>
                  {inr(h.spent)} / {inr(h.budget)} · {Math.round(h.pct)}%
                </span>
                <StatusPill status={h.status} label={h.hasData ? statusLabel[h.status] : 'No data'} />
              </span>
            </button>
          ))}
        </Card>

        <Card className="md:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent transactions</h2>
            <Link to="/transactions" className="text-ac">
              View all
            </Link>
          </div>
          {recent.length ? (
            recent.map((t) => <TxRow key={t.id} tx={t} plan={plan} />)
          ) : (
            <p className="mt-2 text-mut">No transactions this month yet.</p>
          )}
          <Link to="/transactions/new" className="btn">
            Add transaction
          </Link>
        </Card>
      </div>
    </>
  );
}
