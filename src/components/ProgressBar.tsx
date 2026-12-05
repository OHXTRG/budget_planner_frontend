import { toneBg } from '../lib/ui';
import type { Status } from '../types';

interface Props {
  pct: number;
  status?: Status;
  label: string;
}

export default function ProgressBar({ pct, status = 'ok', label }: Props) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.min(100, Math.round(pct))}
      className="mt-1.5 h-2 overflow-hidden rounded bg-line"
    >
      <div className={`h-full ${toneBg[status]}`} style={{ width: `${Math.min(100, pct)}%` }} />
    </div>
  );
}
