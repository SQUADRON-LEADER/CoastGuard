import React from 'react';
import { useTranslation } from 'react-i18next';
import { languages } from '../../i18n/config';

// Only languages the app actually has translations for
const LanguageField: React.FC<{ value: string; onChange: (code: string) => void }> = ({ value, onChange }) => {
  const { i18n } = useTranslation();
  return (
    <div>
      <label htmlFor="language" className="mb-1.5 block text-sm font-semibold text-ocean-800">App language</label>
      <select
        id="language"
        value={value}
        onChange={e => { onChange(e.target.value); i18n.changeLanguage(e.target.value); }}
        className="w-full rounded-xl border border-sand-300 bg-white px-3 py-3 text-base outline-none focus:ring-2 focus:ring-ocean-500"
      >
        {languages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
      </select>
    </div>
  );
};

export default LanguageField;
