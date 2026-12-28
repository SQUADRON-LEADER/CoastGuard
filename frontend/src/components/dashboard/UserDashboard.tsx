import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useReports } from '../../context/ReportsContext';
import DashboardShell from './DashboardShell';
import ReportList from './ReportList';

const newestFirst = (a: { createdAt: Date }, b: { createdAt: Date }) => +new Date(b.createdAt) - +new Date(a.createdAt);

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const { reports, getReportsByUser } = useReports();
  const mine = [...getReportsByUser(user?.id || '')].sort(newestFirst);
  const count = (status: string) => mine.filter(r => r.verificationStatus === status).length;

  return (
    <DashboardShell
      role="community_user"
      name={user?.name}
      action={{ to: '/upload', label: 'Report a hazard' }}
      stats={[
        { label: 'Your reports', value: mine.length },
        { label: 'Waiting for review', value: count('pending') },
        { label: 'Verified', value: count('verified') },
        { label: 'Rejected', value: count('rejected') },
      ]}
    >
      <ReportList
        className="lg:col-span-2"
        title="Your reports"
        reports={mine.slice(0, 8)}
        empty={<>You have not sent a report yet. <Link to="/upload" className="font-semibold underline">Send your first one</Link>.</>}
      />
      <ReportList
        title="Verified near the coast"
        reports={reports.filter(r => r.verificationStatus === 'verified' && r.userId !== user?.id).sort(newestFirst).slice(0, 4)}
        empty="No verified reports from others yet."
      />
    </DashboardShell>
  );
};

export default UserDashboard;
