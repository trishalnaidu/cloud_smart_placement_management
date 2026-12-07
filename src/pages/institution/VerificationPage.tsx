import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getAllStudents, updateStudentVerification } from '../../services/studentStore';
import { DataTable } from '../../components/ui/DataTable';
import { Button } from '../../components/ui/Button';
import { Student } from '../../types';
import { CheckCircle2, XCircle, AlertCircle, ShieldCheck, Clock } from 'lucide-react';

const VerificationPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(() => getAllStudents());
  const [verifying, setVerifying] = useState<string | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setStudents(getAllStudents());
    };
    window.addEventListener('cspm_student_updated', handleUpdate);
    return () => window.removeEventListener('cspm_student_updated', handleUpdate);
  }, []);

  const handleVerify = (id: string) => {
    setVerifying(id);
    setTimeout(() => {
      updateStudentVerification(id, true);
      setStudents(getAllStudents());
      setVerifying(null);
    }, 600);
  };

  const handleReject = (id: string) => {
    updateStudentVerification(id, false);
    setStudents(getAllStudents());
  };

  const unverified = students.filter(s => !s.verified);

  const columns = [
    { key: 'name', title: 'Student', render: (_: unknown, row: Student) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950/70 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-sm">
          {row.name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">{row.email}</p>
        </div>
      </div>
    )},
    { key: 'rollNumber', title: 'Roll No.' },
    { key: 'branch', title: 'Branch' },
    { key: 'cgpa', title: 'CGPA', render: (val: unknown) => <span className="font-semibold text-blue-600 dark:text-blue-400">{String(val)}</span> },
    { key: 'backlogs', title: 'Backlogs', render: (val: unknown) => (
      <span className={`font-medium ${Number(val) === 0 ? 'text-green-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{String(val)}</span>
    )},
    { key: 'verified', title: 'Status', render: (val: unknown) => val ? (
      <span className="text-xs text-green-700 dark:text-emerald-400 bg-green-100 dark:bg-emerald-950/60 border border-green-200 dark:border-emerald-800/50 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 w-fit">
        <CheckCircle2 className="w-3 h-3" /> Verified
      </span>
    ) : (
      <span className="text-xs text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/50 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 w-fit">
        <Clock className="w-3 h-3" /> Pending
      </span>
    )},
    { key: 'actions', title: 'Actions', render: (_: unknown, row: Student) => (
      !row.verified ? (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="primary"
            icon={<CheckCircle2 className="w-3 h-3" />}
            isLoading={verifying === row.id}
            onClick={() => handleVerify(row.id)}
          >
            Verify
          </Button>
          <Button
            size="sm"
            variant="danger"
            icon={<XCircle className="w-3 h-3" />}
            onClick={() => handleReject(row.id)}
          >
            Reject
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Verified ✓</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleReject(row.id)}
          >
            Revoke
          </Button>
        </div>
      )
    )},
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Academic Verification</h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Review and verify student academic credentials</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-xl p-4 flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-amber-500" />
            <div>
              <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">{unverified.length}</p>
              <p className="text-sm text-amber-600 dark:text-amber-400">Pending Verification</p>
            </div>
          </div>
          <div className="bg-green-50 dark:bg-emerald-950/30 border border-green-200 dark:border-emerald-800/40 rounded-xl p-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold text-green-700 dark:text-emerald-300">{students.filter(s => s.verified).length}</p>
              <p className="text-sm text-green-600 dark:text-emerald-400">Verified Students</p>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/40 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{students.length}</p>
              <p className="text-sm text-blue-600 dark:text-blue-400">Total Students</p>
            </div>
          </div>
        </div>

        <DataTable
          columns={columns as any}
          data={students}
          searchable
          searchPlaceholder="Search students to verify..."
          pageSize={8}
        />
      </div>
    </DashboardLayout>
  );
};

export default VerificationPage;