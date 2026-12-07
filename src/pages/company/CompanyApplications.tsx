import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getApplications, updateApplicationStatus } from '../../services/applicationStore';
import { DataTable } from '../../components/ui/DataTable';
import { statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Application } from '../../types';
import { CheckCircle2, XCircle, Eye, Download } from 'lucide-react';

const CompanyApplications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(() => getApplications());
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setApplications(getApplications());
    };
    window.addEventListener('cspm_applications_updated', handleUpdate);
    return () => window.removeEventListener('cspm_applications_updated', handleUpdate);
  }, []);

  const handleUpdateStatus = (id: string, status: Application['status']) => {
    updateApplicationStatus(id, status);
    setApplications(getApplications());
    if (selectedApp && selectedApp.id === id) {
      setSelectedApp(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleExport = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(applications, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `company_applications_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const columns = [
    { key: 'studentName', title: 'Candidate', render: (_: unknown, row: Application) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-950/70 flex items-center justify-center text-violet-700 dark:text-violet-300 font-bold text-sm">{row.studentName.charAt(0)}</div>
        <div>
          <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{row.studentName}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">Student ID: {row.studentId}</p>
        </div>
      </div>
    )},
    { key: 'jobTitle', title: 'Position', sortable: true },
    { key: 'appliedDate', title: 'Applied', sortable: true },
    { key: 'round', title: 'Round' },
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
    { key: 'actions', title: 'Actions', render: (_: unknown, row: Application) => (
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="ghost" icon={<Eye className="w-3 h-3" />} onClick={() => setSelectedApp(row)}>View</Button>
        {!['selected', 'rejected'].includes(row.status) && (
          <>
            <Button size="sm" variant="primary" icon={<CheckCircle2 className="w-3 h-3" />} onClick={() => handleUpdateStatus(row.id, 'shortlisted')}>
              Shortlist
            </Button>
            <Button size="sm" variant="danger" icon={<XCircle className="w-3 h-3" />} onClick={() => handleUpdateStatus(row.id, 'rejected')}>
              Reject
            </Button>
          </>
        )}
      </div>
    )},
  ];

  const stats = [
    { label: 'Total', value: applications.length, color: 'text-gray-900 dark:text-slate-100' },
    { label: 'Applied', value: applications.filter(a => a.status === 'applied').length, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, color: 'text-purple-600 dark:text-purple-400' },
    { label: 'Selected', value: applications.filter(a => a.status === 'selected').length, color: 'text-green-600 dark:text-emerald-400' },
    { label: 'Rejected', value: applications.filter(a => a.status === 'rejected').length, color: 'text-red-600 dark:text-red-400' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Applications</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Review and manage candidate applications</p>
          </div>
          <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={handleExport}>Export</Button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-1">
          {stats.map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm px-5 py-3 flex-shrink-0 min-w-[120px]">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>

        <DataTable
          columns={columns as any}
          data={applications}
          searchable
          searchPlaceholder="Search candidates or positions..."
          pageSize={8}
        />
      </div>

      {/* Application Details Modal */}
      <Modal
        isOpen={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title="Application Details"
        size="md"
        footer={
          selectedApp ? (
            <div className="flex items-center justify-between w-full">
              <div className="flex gap-2">
                {!['selected', 'rejected'].includes(selectedApp.status) && (
                  <>
                    <Button size="sm" onClick={() => handleUpdateStatus(selectedApp.id, 'shortlisted')}>Shortlist</Button>
                    <Button size="sm" variant="danger" onClick={() => handleUpdateStatus(selectedApp.id, 'rejected')}>Reject</Button>
                  </>
                )}
                {selectedApp.status === 'shortlisted' && (
                  <Button size="sm" onClick={() => handleUpdateStatus(selectedApp.id, 'selected')}>Make Offer</Button>
                )}
              </div>
              <Button variant="secondary" onClick={() => setSelectedApp(null)}>Close</Button>
            </div>
          ) : undefined
        }
      >
        {selectedApp && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
                {selectedApp.studentName.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg">{selectedApp.studentName}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">Position: {selectedApp.jobTitle}</p>
                {statusBadge(selectedApp.status)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Company</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedApp.company}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Applied Date</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedApp.appliedDate}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Current Round</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedApp.round}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Status</span>
                <p className="text-sm font-semibold capitalize text-gray-900 dark:text-slate-100">{selectedApp.status}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default CompanyApplications;