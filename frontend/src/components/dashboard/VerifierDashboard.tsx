import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useReports } from '../../context/ReportsContext';
import { canReview } from '../../lib/roles';
import { reviewQueue } from '../../lib/reviewQueue';
import DashboardShell from './DashboardShell';
import ReportList from './ReportList';

const TOOLS = [
  { to: '/map', label: 'Hazard map' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/shelters', label: 'Relief camps' },
  { to: '/social', label: 'Social media monitor' },
];

const VerifierDashboard: React.FC = () => {
  const { user } = useAuth();
  const { reports } = useReports();
  const approved = canReview(user);
  const queue = reviewQueue(reports);
  const today = new Date().toDateString();

  return (
    <DashboardShell
      role="verifier_protector"
      name={user?.name}
      action={approved ? { to: '/verify', label: 'Open review queue' } : undefined}
      stats={[
        { label: 'Waiting for review', value: queue.length },
        { label: 'Severe or critical waiting', value: queue.filter(r => r.severity === 'severe' || r.severity === 'critical').length },
        { label: 'Verified today', value: reports.filter(r => r.verificationStatus === 'verified' && r.verifiedAt && new Date(r.verifiedAt).toDateString() === today).length },
        { label: 'All reports', value: reports.length },
      ]}
    >
      {!approved && (
        <p role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 lg:col-span-3">
          Your verifier account is waiting for approval. You can read reports now; reviewing them opens once an administrator approves you. Sign in again after that.
        </p>
      )}
      <ReportList className="lg:col-span-2" title="Most urgent first" reports={queue.slice(0, 8)} empty="The queue is empty." />
      <nav aria-label="Response tools">
        <h2 className="mb-3 text-lg font-bold text-ocean-900">Response tools</h2>
        <ul className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
          {TOOLS.map(t => <li key={t.to}><Link to={t.to} className="block px-4 py-3 font-semibold text-ocean-800 hover:bg-ocean-50">{t.label}</Link></li>)}
        </ul>
      </nav>
    </DashboardShell>
  );
};

export default VerifierDashboard;
