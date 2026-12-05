import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import MonthNav from '../components/MonthNav';
import TxRow from '../components/TxRow';
import { MOCK_PLAN as plan, MOCK_TX, TODAY } from '../data/mock';
import { currentIndex, monthTx } from '../lib/budget';
import { addMonth, monthLabel } from '../lib/format';
import type { Tx } from '../types';

export default function Transactions() {
  const [list, setList] = useState<Tx[]>(MOCK_TX);
  const [mi, setMi] = useState(() => currentIndex(plan, TODAY));
  const key = addMonth(plan.start, mi);
  const rows = [...monthTx(list, key)].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="my-2 text-2xl font-bold">Transactions</h1>
        <Link to="/transactions/new" className="btn btn-sm">
          + Add
        </Link>
      </div>
      <MonthNav
        label={monthLabel(key)}
        sub={`Month ${mi + 1} of ${plan.months}`}
        canPrev={mi > 0}
        canNext={mi < plan.months - 1}
        onPrev={() => setMi(mi - 1)}
        onNext={() => setMi(mi + 1)}
      />
      <Card>
        {rows.length ? (
          rows.map((t) => (
            <TxRow key={t.id} tx={t} plan={plan} onDelete={(id) => setList((prev) => prev.filter((x) => x.id !== id))} />
          ))
        ) : (
          <p className="text-mut">Nothing in this month yet. Add your first transaction.</p>
        )}
      </Card>
    </>
  );
}
