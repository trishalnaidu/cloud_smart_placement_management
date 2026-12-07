import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockInstitutions, mockCompanies } from '../../data/mockData';
import { getAllStudents, saveStudentProfile } from '../../services/studentStore';
import { DataTable } from '../../components/ui/DataTable';
import { statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Student, Institution, Company } from '../../types';
import {
  Users, GraduationCap, Building2, Shield, Eye, Download, CheckCircle2,
  XCircle, Filter
} from 'lucide-react';

type TabType = 'students' | 'institutions' | 'companies';

export const UserManagement: React.FC = () => {
  const [tab, setTab] = useState<TabType>('students');
  const [students, setStudents] = useState<Student[]>(getAllStudents);
  const [institutions, setInstitutions] = useState<Institution[]>(mockInstitutions);
  const [companies, setCompanies] = useState<Company[]>(mockCompanies);

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentModal, setStudentModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const toggleStudentStatus = (studentId: string) => {
    setStudents(prev => {
      const updated = prev.map(s => {
        if (s.id === studentId) {
          const newStatus = s.status === 'active' ? 'inactive' as const : 'active' as const;
          const next = { ...s, status: newStatus };
          saveStudentProfile(next);
          return next;
        }
        return s;
      });
      return updated;
    });
    setToastMessage('Student status successfully updated.');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleExport = () => {
    const data = tab === 'students' ? JSON.stringify(students, null, 2) : tab === 'institutions' ? JSON.stringify(institutions, null, 2) : JSON.stringify(companies, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CSPM_${tab}_export.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToastMessage(`Exported ${tab} dataset successfully.`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const studentColumns = [
    {
      key: 'name',
      title: 'Student',
      render: (_: unknown, row: Student) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-bold text-sm flex items-center justify-center flex-shrink-0">
            {row.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: 'institution', title: 'Institution', sortable: true },
    { key: 'branch', title: 'Branch', sortable: true },
    {
      key: 'cgpa',
      title: 'CGPA',
      sortable: true,
      render: (val: unknown) => <span className="font-bold text-blue-600 dark:text-blue-400">{String(val)}</span>
    },
    { key: 'graduationYear', title: 'Grad Year', sortable: true },
    {
      key: 'verified',
      title: 'Verification',
      render: (val: unknown) => val ? (
        <span className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full font-medium inline-flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" /> Verified
        </span>
      ) : (
        <span className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full font-medium">
          Pending
        </span>
      )
    },
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: unknown, row: Student) => (
        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => { setSelectedStudent(row); setStudentModal(true); }}
            icon={<Eye className="w-3.5 h-3.5" />}
          >
            View
          </Button>
          <Button
            size="sm"
            variant={row.status === 'active' ? 'danger' : 'outline'}
            onClick={() => toggleStudentStatus(row.id)}
          >
            {row.status === 'active' ? 'Suspend' : 'Activate'}
          </Button>
        </div>
      )
    },
  ];

  const companyColumns = [
    {
      key: 'name',
      title: 'Company',
      render: (_: unknown, row: Company) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 font-bold text-sm flex items-center justify-center flex-shrink-0">
            {row.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400">{row.industry}</p>
          </div>
        </div>
      )
    },
    { key: 'location', title: 'Headquarters' },
    { key: 'size', title: 'Employees' },
    { key: 'jobsPosted', title: 'Active Drives' },
    { key: 'hiresThisYear', title: 'Offers' },
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
  ];

  const tabs: { key: TabType; label: string; icon: React.ReactNode; count: number }[] = [
    { key: 'students', label: 'Students', icon: <GraduationCap className="w-4 h-4" />, count: students.length },
    { key: 'institutions', label: 'Institutions', icon: <Building2 className="w-4 h-4" />, count: institutions.length },
    { key: 'companies', label: 'Companies', icon: <Shield className="w-4 h-4" />, count: companies.length },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">System User & Role Management</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Manage permissions, accreditation status, and identity accounts.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={handleExport}>
              Export {tab}
            </Button>
          </div>
        </div>

        {toastMessage && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-center gap-2 animate-fade-in shadow-xs text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            {toastMessage}
          </div>
        )}

        {/* Tab Selector */}
        <div className="flex gap-1.5 bg-gray-100 dark:bg-slate-800 p-1.5 rounded-xl w-fit border border-gray-200 dark:border-slate-700 transition-colors">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                tab === t.key
                  ? 'bg-white dark:bg-slate-900 text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                tab === t.key
                  ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300'
                  : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-slate-400'
              }`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {tab === 'students' && (
          <DataTable
            columns={studentColumns}
            data={students}
            searchable
            searchPlaceholder="Search candidates by name, branch, or college..."
            pageSize={8}
          />
        )}

        {tab === 'institutions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {institutions.map(inst => (
              <div key={inst.id} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-sm shadow-xs">
                      {inst.code.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{inst.name}</h3>
                      <p className="text-xs text-gray-500 dark:text-slate-400">{inst.location} • {inst.type}</p>
                    </div>
                  </div>
                  {statusBadge(inst.status)}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-2.5 border border-gray-100 dark:border-slate-800">
                    <p className="font-bold text-gray-900 dark:text-slate-100 text-sm">{inst.students.toLocaleString()}</p>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400">Roster Count</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-2.5 border border-gray-100 dark:border-slate-800">
                    <p className="font-bold text-gray-900 dark:text-slate-100 text-sm">{inst.code}</p>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400">Campus Code</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-2.5 border border-gray-100 dark:border-slate-800">
                    <p className="font-bold text-gray-900 dark:text-slate-100 text-sm">{inst.affiliation}</p>
                    <p className="text-[11px] text-gray-500 dark:text-slate-400">Accreditation</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="flex-1 justify-center"
                    onClick={() => {
                      setToastMessage(`Inspected record for ${inst.name}.`);
                      setTimeout(() => setToastMessage(''), 2500);
                    }}
                  >
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    variant={inst.status === 'active' ? 'danger' : 'primary'}
                    className="flex-1 justify-center"
                    onClick={() => {
                      setInstitutions(prev => prev.map(i => i.id === inst.id ? { ...i, status: i.status === 'active' ? 'inactive' : 'active' } : i));
                      setToastMessage(`Updated status for ${inst.name}.`);
                      setTimeout(() => setToastMessage(''), 2500);
                    }}
                  >
                    {inst.status === 'active' ? 'Suspend' : 'Activate'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'companies' && (
          <DataTable
            columns={companyColumns}
            data={companies}
            searchable
            searchPlaceholder="Search enterprise recruiters..."
            pageSize={8}
          />
        )}
      </div>

      {/* Student View Modal */}
      <Modal
        isOpen={studentModal}
        onClose={() => setStudentModal(false)}
        title="Student Details"
        size="md"
        footer={<Button onClick={() => setStudentModal(false)}>Close</Button>}
      >
        {selectedStudent && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-lg">
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base">{selectedStudent.name}</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">{selectedStudent.email} • {selectedStudent.phone}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 dark:bg-slate-800/60 p-4 rounded-xl border border-gray-100 dark:border-slate-800">
              <div><span className="text-gray-400 block">Roll Number:</span><span className="font-semibold text-gray-900 dark:text-white">{selectedStudent.rollNumber}</span></div>
              <div><span className="text-gray-400 block">College:</span><span className="font-semibold text-gray-900 dark:text-white">{selectedStudent.institution}</span></div>
              <div><span className="text-gray-400 block">Branch:</span><span className="font-semibold text-gray-900 dark:text-white">{selectedStudent.branch}</span></div>
              <div><span className="text-gray-400 block">CGPA:</span><span className="font-semibold text-blue-600 dark:text-blue-400">{selectedStudent.cgpa} / 10.0</span></div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default UserManagement;
