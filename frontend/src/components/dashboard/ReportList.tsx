import React from 'react';
import ReportMedia from '../common/ReportMedia';
import { formatTimeAgo } from '../../lib/utils';
import type { Upload } from '../../types';

const STATUS: Record<string, string> = {
  verified: 'bg-emerald-100 text-emerald-900',
  pending: 'bg-amber-100 text-amber-900',
  flagged: 'bg-coral-100 text-coral-900',
  rejected: 'bg-coral-100 text-coral-900',
};

const ReportList: React.FC<{ title: string; reports: Upload[]; empty: React.ReactNode; className?: string }> = ({ title, reports, empty, className }) => (
  <section className={className}>
    <h2 className="mb-3 text-lg font-bold text-ocean-900">{title}</h2>
    {reports.length === 0 ? (
      <div className="rounded-2xl border border-dashed border-sand-300 p-6 text-sand-800">{empty}</div>
    ) : (
      <ul className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
        {reports.map(r => (
          <li key={r.id} className="flex items-start gap-3 p-4">
            <ReportMedia src={r.thumbnailUrl || r.fileUrl} type={r.type} alt={r.title} thumbnail className="h-14 w-14 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ocean-900">{r.title}</p>
              <p className="truncate text-sm text-sand-800">{r.location?.address || 'No location'}, {formatTimeAgo(new Date(r.createdAt))}</p>
              {r.flagReason && <p className="mt-1 text-sm text-coral-800">Reason: {r.flagReason}</p>}
            </div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS[r.verificationStatus] ?? STATUS.pending}`}>{r.verificationStatus}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default ReportList;
