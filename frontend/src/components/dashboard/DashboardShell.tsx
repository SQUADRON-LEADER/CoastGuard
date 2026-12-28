import ReportsStatus from '../common/ReportsStatus';
import React from 'react';
import { Link } from 'react-router-dom';
import { ROLES } from '../../lib/roles';
import type { UserRole } from '../../types';

interface Props {
  role: UserRole;
  name?: string;
  action?: { to: string; label: string };
  stats: { label: string; value: number | string }[];
  children: React.ReactNode;
}

const DashboardShell: React.FC<Props> = ({ role, name, action, stats, children }) => {
  const { label, summary, icon: Icon, solid } = ROLES[role];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${solid}`}>
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ocean-900">{name || label}</h1>
            <p className="text-sand-800">{label}. {summary}</p>
          </div>
        </div>
        {action && <Link to={action.to} className={`inline-flex min-h-12 items-center rounded-xl px-6 font-semibold text-white ${solid}`}>{action.label}</Link>}
      </header>
      <ReportsStatus />

      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand-200 bg-sand-200 sm:grid-cols-4">
        {stats.map(s => (
          <div key={s.label} className="flex flex-col-reverse bg-white p-4">
            <dt className="text-sm text-sand-800">{s.label}</dt>
            <dd className="text-3xl font-bold tabular-nums text-ocean-900">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">{children}</div>
    </div>
  );
};

export default DashboardShell;
