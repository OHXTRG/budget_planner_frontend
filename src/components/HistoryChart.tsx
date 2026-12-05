import { toneFill } from '../lib/ui';
import type { Status } from '../types';

export interface HistoryPoint {
  key: string;
  label: string;
  budget: number;
  spent: number;
  status: Status;
}

const W = 420;
const H = 200;
const LEFT = 44;
const BOTTOM = 24;
const TOP = 10;

export default function HistoryChart({ points }: { points: HistoryPoint[] }) {
  const plotW = W - LEFT - 6;
  const plotH = H - BOTTOM - TOP;
  const max = Math.max(...points.map((p) => Math.max(p.budget, p.spent)), 1);
  const top = max * 1.1;
  const slot = plotW / points.length;
  const barW = Math.min(22, slot * 0.36);
  const y = (v: number) => TOP + plotH - (v / top) * plotH;
  const ticks = [0, 0.5, 1].map((f) => max * f);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Budget versus amount spent, month by month"
      className="mt-2 h-auto w-full"
    >
      {ticks.map((v, i) => (
        <g key={i}>
          <line x1={LEFT} x2={W - 6} y1={y(v)} y2={y(v)} className="stroke-line" />
          <text x={LEFT - 6} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-mut">
            {v >= 1000 ? `${Math.round(v / 1000)}k` : Math.round(v)}
          </text>
        </g>
      ))}
      {points.map((p, j) => {
        const cx = LEFT + slot * j + slot / 2;
        return (
          <g key={p.key}>
            <rect
              x={cx - barW - 1}
              y={y(p.budget)}
              width={barW}
              height={TOP + plotH - y(p.budget)}
              strokeWidth={1.5}
              className="fill-none stroke-edge"
            />
            <rect
              x={cx + 1}
              y={y(p.spent)}
              width={barW}
              height={TOP + plotH - y(p.spent)}
              className={toneFill[p.status]}
            />
            <text x={cx} y={H - 6} textAnchor="middle" fontSize={11} className="fill-mut">
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
