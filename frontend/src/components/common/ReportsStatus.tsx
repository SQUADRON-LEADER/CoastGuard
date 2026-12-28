import React from 'react';
import { useReports } from '../../context/ReportsContext';

// Without this an unreachable server looks exactly like "no reports"
const ReportsStatus: React.FC = () => {
  const { loading, error, refreshReports } = useReports();
  if (loading) return <p role="status" className="mt-4 text-sand-800">Loading reports…</p>;
  if (!error) return null;
  return (
    <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-coral-300 bg-coral-50 p-4 text-coral-900">
      <p>Reports could not be loaded, so the numbers below may be incomplete. {error}</p>
      <button type="button" onClick={() => refreshReports()} className="min-h-11 rounded-lg bg-coral-700 px-4 font-semibold text-white">Try again</button>
    </div>
  );
};

export default ReportsStatus;
