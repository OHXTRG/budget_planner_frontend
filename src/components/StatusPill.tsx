import { statusLabel } from '../lib/budget';
import { toneText } from '../lib/ui';
import type { Status } from '../types';

export default function StatusPill({ status, label }: { status: Status; label?: string }) {
  return (
    <span className={`rounded-full border border-current px-2.5 py-0.5 text-[13px] font-semibold ${toneText[status]}`}>
      {label ?? statusLabel[status]}
    </span>
  );
}
