interface Props {
  label: string;
  sub: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

const arrow =
  'grid size-11 place-items-center rounded-xl border border-edge bg-surface text-[22px] text-ink disabled:opacity-40';

export default function MonthNav({ label, sub, canPrev, canNext, onPrev, onNext }: Props) {
  return (
    <div className="mb-3 flex items-center justify-between text-center">
      <button type="button" className={arrow} onClick={onPrev} disabled={!canPrev} aria-label="Previous month">
        ‹
      </button>
      <div>
        <strong>{label}</strong>
        <div className="text-[13px] text-mut">{sub}</div>
      </div>
      <button type="button" className={arrow} onClick={onNext} disabled={!canNext} aria-label="Next month">
        ›
      </button>
    </div>
  );
}
