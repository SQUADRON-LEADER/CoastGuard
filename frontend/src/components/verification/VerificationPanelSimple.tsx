import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useReports } from '../../context/ReportsContext';
import { useAuth } from '../../context/AuthContext';
import { reviewQueue } from '../../lib/reviewQueue';
import { formatTimeAgo } from '../../lib/utils';
import ReportMedia from '../common/ReportMedia';
import ReportsStatus from '../common/ReportsStatus';
import type { Upload, VerificationStatus } from '../../types';

type Filter = 'pending' | 'flagged' | 'all';

const ReviewCard: React.FC<{ report: Upload }> = ({ report }) => {
  const { updateReport } = useReports();
  const { user } = useAuth();
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const own = report.userId === user?.id;

  const decide = async (verificationStatus: VerificationStatus) => {
    setBusy(true);
    try {
      await updateReport(report.id, { verificationStatus, ...(reason.trim() && { flagReason: reason.trim() }) });
      toast.success(`Report ${verificationStatus}`);
    } catch (error) {
      toast.error(`Not saved. ${(error as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const button = 'min-h-11 rounded-xl px-5 font-semibold disabled:opacity-50';

  return (
    <li className="grid gap-4 rounded-2xl border border-sand-200 bg-white p-4 md:grid-cols-[16rem_1fr]">
      <ReportMedia src={report.fileUrl} type={report.type} alt={report.title} className="h-48 w-full rounded-xl object-cover" />
      <div>
        <h2 className="text-lg font-bold text-ocean-900">{report.title}</h2>
        <p className="text-sm capitalize text-sand-800">
          {report.severity ?? 'unrated'} {report.hazardType?.replace(/_/g, ' ')}, {report.location?.address || 'no location'}
        </p>
        <p className="text-sm text-sand-800">{report.userName}, {formatTimeAgo(new Date(report.createdAt))}. Status: {report.verificationStatus}</p>
        <p className="mt-2 text-ocean-900">{report.description}</p>

        {own ? (
          <p className="mt-3 text-sm font-semibold text-sand-800">This is your report, so someone else has to review it.</p>
        ) : (
          <>
            <label className="mt-3 block text-sm font-semibold text-ocean-800" htmlFor={`reason-${report.id}`}>Reason (needed to reject or flag)</label>
            <input id={`reason-${report.id}`} value={reason} onChange={e => setReason(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sand-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-ocean-500" />
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" disabled={busy || report.verificationStatus === 'verified'} onClick={() => decide('verified')} className={`${button} bg-emerald-700 text-white`}>Verify</button>
              <button type="button" disabled={busy || !reason.trim()} onClick={() => decide('rejected')} className={`${button} bg-coral-700 text-white`}>Reject</button>
              <button type="button" disabled={busy || !reason.trim()} onClick={() => decide('flagged')} className={`${button} border border-sand-300 text-ocean-800`}>Flag</button>
            </div>
          </>
        )}
      </div>
    </li>
  );
};

const VerificationPanelSimple: React.FC = () => {
  const { reports } = useReports();
  const [filter, setFilter] = useState<Filter>('pending');

  const lists: Record<Filter, Upload[]> = {
    pending: reviewQueue(reports),
    flagged: reports.filter(r => r.verificationStatus === 'flagged'),
    all: reports,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight text-ocean-900">Review reports</h1>
      <p className="text-sand-800">Pending reports are ordered by severity, then by how long they have waited.</p>
      <ReportsStatus />

      <div className="my-5 flex flex-wrap gap-2">
        {(Object.keys(lists) as Filter[]).map(key => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}
            className={`min-h-11 rounded-xl border px-4 font-semibold capitalize ${filter === key ? 'border-ocean-700 bg-ocean-700 text-white' : 'border-sand-300 bg-white text-ocean-800'}`}>
            {key} ({lists[key].length})
          </button>
        ))}
      </div>

      {lists[filter].length === 0 ? (
        <p className="rounded-2xl border border-dashed border-sand-300 p-6 text-sand-800">No {filter === 'all' ? '' : filter} reports.</p>
      ) : (
        <ul className="space-y-4">{lists[filter].map(r => <ReviewCard key={r.id} report={r} />)}</ul>
      )}
    </div>
  );
};

export default VerificationPanelSimple;
