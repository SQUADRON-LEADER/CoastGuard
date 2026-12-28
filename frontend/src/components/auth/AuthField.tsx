import React from 'react';
import { AlertCircle, type LucideIcon } from 'lucide-react';

interface Props extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon: LucideIcon;
  error?: string;
  hint?: string;
  trailing?: React.ReactNode;
}

const AuthField: React.FC<Props> = ({ id, label, value, onChange, icon: Icon, error, hint, trailing, ...input }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ocean-800">{label}</label>
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand-700" aria-hidden="true" />
      <input
        {...input}
        id={id}
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={`w-full rounded-xl border bg-white py-3 pl-10 text-base text-ocean-900 outline-none focus:ring-2 focus:ring-ocean-500 ${trailing ? 'pr-12' : 'pr-3.5'} ${error ? 'border-coral-600' : 'border-sand-300'}`}
      />
      {trailing && <div className="absolute right-0.5 top-1/2 -translate-y-1/2">{trailing}</div>}
    </div>
    {error ? (
      <p id={`${id}-note`} className="mt-1 flex items-center gap-1 text-sm text-coral-700"><AlertCircle className="h-4 w-4" aria-hidden="true" />{error}</p>
    ) : hint ? (
      <p id={`${id}-note`} className="mt-1 text-sm text-sand-700">{hint}</p>
    ) : null}
  </div>
);

export default AuthField;
