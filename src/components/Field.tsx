import type { InputHTMLAttributes } from 'react';

type Props = { label: string; id: string } & InputHTMLAttributes<HTMLInputElement>;

export default function Field({ label, id, ...rest }: Props) {
  return (
    <div className="mt-3">
      <label htmlFor={id} className="text-sm text-mut">
        {label}
      </label>
      <input id={id} {...rest} className="input mt-1.5" />
    </div>
  );
}
