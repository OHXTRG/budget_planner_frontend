import { statusOf } from '../lib/budget';
import { inr } from '../lib/format';
import { toneText } from '../lib/ui';
import ProgressBar from './ProgressBar';

interface Props {
  name: string;
  spent: number;
  limit: number;
}

export default function CategoryRow({ name, spent, limit }: Props) {
  const pct = limit ? (spent / limit) * 100 : spent > 0 ? 100 : 0;
  const status = statusOf(pct);
  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span>{name}</span>
        <span className={`text-[13px] ${status === 'ok' ? 'text-mut' : `font-semibold ${toneText[status]}`}`}>
          {inr(spent)} / {inr(limit)} · {Math.round(pct)}%
        </span>
      </div>
      <ProgressBar pct={pct} status={status} label={`${name} budget used`} />
    </div>
  );
}
