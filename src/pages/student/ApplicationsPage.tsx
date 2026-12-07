import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getApplications } from '../../services/applicationStore';
import { getStudentProfile } from '../../services/studentStore';
import { statusBadge } from '../../components/ui/Badge';
import { DataTable } from '../../components/ui/DataTable';
import { Application } from '../../types';
import { ClipboardList, Building2, Calendar, TrendingUp } from 'lucide-react';

const ApplicationsPage: React.FC = () => {
  const student = getStudentProfile();
  const [applications, setApplications] = useState<Application[]>(() => {
    return getApplications().filter(a => a.studentId === student.id || a.studentId === 's001');
  });

  useEffect(() => {
    const handleAppsUpdate = (e: Event) => {
      const custom = e as CustomEvent<Application[]>;
      if (custom.detail) {
        setApplications(custom.detail.filter(a => a.studentId === student.id || a.studentId === 's001'));
      }
    };
    window.addEventListener('cspm_applications_updated', handleAppsUpdate);
    return () => window.removeEventListener('cspm_applications_updated', handleAppsUpdate);
  }, [student.id]);

  const stats = [
    { label: 'Total Applied', value: applications.length, icon: <ClipboardList className="w-5 h-5 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-50 dark:bg-blue-950/60' },
    { label: 'Shortlisted / Interviews', value: applications.filter(a => ['shortlisted', 'interviewed', 'selected'].includes(a.status)).length, icon: <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />, bg: 'bg-purple-50 dark:bg-purple-950/60' },
    { label: 'Closed / Rejected', value: applications.filter(a => a.status === 'rejected').length, icon: <Building2 className="w-5 h-5 text-red-500 dark:text-red-400" />, bg: 'bg-red-50 dark:bg-red-950/60' },
    { label: 'Selected / Offers', value: applications.filter(a => a.status === 'selected').length, icon: <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
  ];

  const columns = [
    {
      key: 'company',
      title: 'Company & Role',
      render: (_: unknown, row: Application) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm flex-shrink-0">
            {row.company.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{row.jobTitle}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">{row.company}</p>
          </div>
        </div>
      )
    },
    { key: 'appliedDate', title: 'Applied Date', sortable: true },
    { key: 'round', title: 'Current Hiring Stage' },
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">My Job Applications</h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Track your interview stages, shortlists, and placement offers in real time.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 flex items-center gap-3.5 transition-colors">
              <div className={`${s.bg} p-2.5 rounded-xl flex-shrink-0`}>{s.icon}</div>
              <div>
                <p className="text-xl font-bold text-gray-900 dark:text-slate-100">{s.value}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <DataTable
          columns={columns}
          data={applications}
          searchable
          searchPlaceholder="Search by company or role..."
          pageSize={10}
        />
      </div>
    </DashboardLayout>
  );
};

export default ApplicationsPage;
