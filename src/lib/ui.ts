import type { Status } from '../types';

// Full class names so Tailwind can see them.
export const toneText: Record<Status, string> = { ok: 'text-ac', warn: 'text-warn', bad: 'text-bad' };
export const toneBg: Record<Status, string> = { ok: 'bg-ac', warn: 'bg-warn', bad: 'bg-bad' };
export const toneFill: Record<Status, string> = { ok: 'fill-ac', warn: 'fill-warn', bad: 'fill-bad' };
