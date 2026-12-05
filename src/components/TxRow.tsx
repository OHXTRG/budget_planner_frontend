import { inr, shortDate } from '../lib/format';
import type { Plan, Tx } from '../types';

interface Props {
  tx: Tx;
  plan: Plan;
  onDelete?: (id: string) => void;
}

export default function TxRow({ tx, plan, onDelete }: Props) {
  const item = plan.items.find((i) => i.id === tx.cat);
  const saving = item?.type === 'sav';
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
      <div>
        <div>{tx.note || item?.name || 'Transaction'}</div>
        <div className="text-[13px] text-mut">
          {item?.name ?? 'Uncategorised'} · {shortDate(tx.date)}
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <b className={saving ? 'text-ac' : ''}>
          {saving ? '+' : '−'}
          {inr(tx.amt)}
        </b>
        {onDelete && (
          <button
            type="button"
            aria-label="Delete transaction"
            onClick={() => onDelete(tx.id)}
            className="grid size-11 place-items-center rounded-[10px] border border-edge bg-surface text-xl text-bad"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
