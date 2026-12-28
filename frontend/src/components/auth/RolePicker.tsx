import React from 'react';
import { ROLES, ROLE_IDS } from '../../lib/roles';
import type { UserRole } from '../../types';

const RolePicker: React.FC<{ value: UserRole; onChange: (role: UserRole) => void }> = ({ value, onChange }) => (
  <fieldset className="space-y-2">
    <legend className="mb-1.5 text-sm font-semibold text-ocean-800">Your role</legend>
    {ROLE_IDS.map(id => {
      const { label, summary, can, note, icon: Icon, solid, selected } = ROLES[id];
      const checked = value === id;
      return (
        <label key={id} className={`flex cursor-pointer gap-3 rounded-xl border-2 p-4 focus-within:ring-2 focus-within:ring-ocean-500 ${checked ? selected : 'border-sand-200'}`}>
          <input type="radio" name="role" value={id} checked={checked} onChange={() => onChange(id)} className="sr-only" />
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${solid}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="block">
            <span className="block font-semibold text-ocean-900">{label}</span>
            <span className="block text-sm text-sand-800">{summary}</span>
            {checked && (
              <span className="mt-2 block text-sm text-ocean-900">
                {can.join(' · ')}
                {note && <span className="mt-1 block font-semibold">{note}</span>}
              </span>
            )}
          </span>
        </label>
      );
    })}
  </fieldset>
);

export default RolePicker;
