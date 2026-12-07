import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { DataTable } from '../../components/ui/DataTable';
import { statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { analyticsData } from '../../data/mockData';
import { getAllStudents, updateStudentVerification } from '../../services/studentStore';
import { Student } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { Users, ShieldCheck, GraduationCap, TrendingUp, Eye, CheckCircle2, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const InstitutionDashboard: React.FC = () => {
  const { theme } = useTheme();
  const [students, setStudents] = useState<Student[]>(() => getAllStudents());
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [verifyModal, setVerifyModal] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setStudents(getAllStudents());
    };
    window.addEventListener('cspm_student_updated', handleUpdate);
    return () => window.removeEventListener('cspm_student_updated', handleUpdate);
  }, []);

  const verified = students.filter(s => s.verified).length;
  const placed = students.filter(s => s.status === 'placed').length;

  const handleVerify = (studentId: string) => {
    updateStudentVerification(studentId, true);
    setStudents(getAllStudents());
    if (selectedStudent && selectedStudent.id === studentId) {
      setSelectedStudent(prev => prev ? { ...prev, verified: true } : null);
    }
    setVerifyModal(false);
  };

  const columns = [
    { key: 'name', title: 'Student', sortable: true, render: (_: unknown, row: Student) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/70 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-sm">
          {row.name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">{row.rollNumber}</p>
        </div>
      </div>
    )},
    { key: 'branch', title: 'Branch', sortable: true },
    { key: 'cgpa', title: 'CGPA', sortable: true, render: (val: unknown) => (
      <span className={`font-semibold ${Number(val) >= 8 ? 'text-green-600 dark:text-emerald-400' : Number(val) >= 7 ? 'text-blue-600 dark:text-blue-400' : 'text-amber-600 dark:text-amber-400'}`}>
        {String(val)}
      </span>
    )},
    { key: 'backlogs', title: 'Backlogs' },
    { key: 'graduationYear', title: 'Grad Year' },
    { key: 'verified', title: 'Verified', render: (val: unknown) => val ? (
      <span className="text-xs text-green-700 dark:text-emerald-400 bg-green-100 dark:bg-emerald-950/60 border border-green-200 dark:border-emerald-800/50 px-2 py-0.5 rounded-full font-medium flex items-center gap-1 w-fit">
        <CheckCircle2 className="w-3 h-3" /> Verified
      </span>
    ) : (
      <span className="text-xs text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/50 px-2 py-0.5 rounded-full font-medium w-fit">Pending</span>
    )},
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
    { key: 'actions', title: 'Actions', render: (_: unknown, row: Student) => (
      <div className="flex items-center gap-2">
        <button
          onClick={() => { setSelectedStudent(row); setVerifyModal(true); }}
          className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium flex items-center gap-1 hover:underline"
        >
          <Eye className="w-3 h-3" /> View
        </button>
        {!row.verified && (
          <button
            onClick={() => { setSelectedStudent(row); setVerifyModal(true); }}
            className="text-xs text-green-600 dark:text-emerald-400 hover:text-green-700 font-medium flex items-center gap-1 hover:underline"
          >
            <CheckCircle2 className="w-3 h-3" /> Verify
          </button>
        )}
      </div>
    )},
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-sm">
          <h1 className="text-2xl font-bold">Institution Dashboard</h1>
          <p className="text-indigo-100 mt-1">National Institute of Technology · Training & Placement Office</p>
          <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
            <span>Academic Year: 2024-25</span>
            <span>Active Batch: 2025</span>
            <span className="bg-indigo-500/40 px-2.5 py-0.5 rounded-full border border-indigo-400/30 text-xs">AICTE Accredited</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={students.length} change="+12 this week" changeType="increase" icon={<Users className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50 dark:bg-blue-950/40" />
          <StatCard title="Verified Students" value={verified} description={`${students.length > 0 ? ((verified/students.length)*100).toFixed(0) : 0}% of total`} icon={<ShieldCheck className="w-5 h-5 text-green-600" />} iconBg="bg-green-50 dark:bg-emerald-950/40" />
          <StatCard title="Placed Students" value={placed} change="+5 this month" changeType="increase" icon={<GraduationCap className="w-5 h-5 text-violet-600" />} iconBg="bg-violet-50 dark:bg-violet-950/40" />
          <StatCard title="Placement Rate" value={`${students.length > 0 ? ((placed/students.length)*100).toFixed(0) : 0}%`} description="Current batch" icon={<TrendingUp className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50 dark:bg-amber-950/40" />
        </div>

        {/* Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Branch-wise Placement Progress</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={analyticsData.branchPlacement}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#f0f0f0'} />
              <XAxis dataKey="branch" tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
              <YAxis tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                  borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                  color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                  borderRadius: '0.75rem',
                }}
              />
              <Bar dataKey="placed" name="Placed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="total" name="Total" fill={theme === 'dark' ? '#1e293b' : '#e0e7ff'} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Student Table */}
        <DataTable
          columns={columns as any}
          data={students}
          searchable
          searchPlaceholder="Search students..."
          actions={
            <Button size="sm" variant="secondary" icon={<Filter className="w-4 h-4" />}>Filter</Button>
          }
        />
      </div>

      {/* Student Detail Modal */}
      <Modal
        isOpen={verifyModal}
        onClose={() => setVerifyModal(false)}
        title="Student Details & Verification"
        size="md"
        footer={
          selectedStudent && !selectedStudent.verified ? (
            <>
              <Button variant="secondary" onClick={() => setVerifyModal(false)}>Cancel</Button>
              <Button icon={<CheckCircle2 className="w-4 h-4" />} onClick={() => handleVerify(selectedStudent.id)}>Verify Student</Button>
            </>
          ) : (
            <Button onClick={() => setVerifyModal(false)}>Close</Button>
          )
        }
      >
        {selectedStudent && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-lg">{selectedStudent.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selectedStudent.email}</p>
                {statusBadge(selectedStudent.verified ? 'verified' : 'pending')}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Roll Number', value: selectedStudent.rollNumber },
                { label: 'Branch', value: selectedStudent.branch },
                { label: 'CGPA', value: selectedStudent.cgpa },
                { label: 'Backlogs', value: selectedStudent.backlogs },
                { label: 'Graduation Year', value: selectedStudent.graduationYear },
                { label: 'Status', value: selectedStudent.status },
              ].map(({ label, value }) => (
                <div key={label} className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-500 dark:text-slate-400">{label}</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-slate-100 mt-0.5">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedStudent.skills.map(s => (
                  <span key={s} className="text-xs bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800/40">{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default InstitutionDashboard;
