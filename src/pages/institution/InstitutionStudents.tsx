import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getAllStudents, updateStudentVerification } from '../../services/studentStore';
import { DataTable } from '../../components/ui/DataTable';
import { statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Student } from '../../types';
import {
  Users, CheckCircle2, XCircle, Eye, Download,
  SlidersHorizontal
} from 'lucide-react';

export const InstitutionStudents: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(() => getAllStudents());
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [cgpaMin, setCgpaMin] = useState('');

  useEffect(() => {
    const handleUpdate = () => {
      setStudents(getAllStudents());
    };
    window.addEventListener('cspm_student_updated', handleUpdate);
    return () => window.removeEventListener('cspm_student_updated', handleUpdate);
  }, []);

  const filteredStudents = students.filter(student => {
    if (branchFilter !== 'all' && student.branch !== branchFilter) return false;
    if (statusFilter !== 'all' && student.status !== statusFilter) return false;
    if (cgpaMin && student.cgpa < parseFloat(cgpaMin)) return false;
    return true;
  });

  const handleVerifyToggle = (studentId: string) => {
    const current = students.find(s => s.id === studentId);
    if (!current) return;
    updateStudentVerification(studentId, !current.verified);
    setStudents(getAllStudents());
    if (selectedStudent && selectedStudent.id === studentId) {
      setSelectedStudent(prev => prev ? { ...prev, verified: !prev.verified } : null);
    }
  };

  const handleExportRoster = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(filteredStudents, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `student_roster_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const columns = [
    {
      key: 'name',
      title: 'Student Name',
      sortable: true,
      render: (_: unknown, row: Student) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-sm shadow-sm">
            {row.name.charAt(0)}
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-slate-100">{row.name}</div>
            <div className="text-xs text-gray-500 dark:text-slate-400">{row.rollNumber}</div>
          </div>
        </div>
      ),
    },
    { key: 'branch', title: 'Branch', sortable: true },
    {
      key: 'cgpa',
      title: 'CGPA',
      sortable: true,
      render: (val: unknown) => (
        <span className="font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded text-xs border border-blue-200 dark:border-blue-900">
          {Number(val).toFixed(2)}
        </span>
      ),
    },
    { key: 'backlogs', title: 'Backlogs', sortable: true },
    { key: 'graduationYear', title: 'Batch', sortable: true },
    {
      key: 'verified',
      title: 'Verification',
      render: (val: unknown) => (
        val ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Verified
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
            <XCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Pending
          </span>
        )
      ),
    },
    {
      key: 'status',
      title: 'Placement Status',
      render: (val: unknown) => statusBadge(String(val)),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: unknown, row: Student) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setSelectedStudent(row);
              setIsModalOpen(true);
            }}
            icon={<Eye className="w-3.5 h-3.5" />}
          >
            Details
          </Button>
          <Button
            size="sm"
            variant={row.verified ? 'outline' : 'primary'}
            onClick={() => handleVerifyToggle(row.id)}
          >
            {row.verified ? 'Revoke' : 'Verify'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Student Management</h1>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              View, filter, verify, and track academic records of all registered students.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={handleExportRoster}>
              Export Roster
            </Button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300">
              <SlidersHorizontal className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              <span>Filters:</span>
            </div>
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100"
            >
              <option value="all">All Branches</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics & Communication">Electronics & Communication</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100"
            >
              <option value="all">All Placement Statuses</option>
              <option value="placed">Placed</option>
              <option value="seeking">Seeking</option>
              <option value="registered">Registered</option>
            </select>

            <input
              type="number"
              placeholder="Min CGPA"
              value={cgpaMin}
              onChange={(e) => setCgpaMin(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 w-32"
            />
          </div>

          <div className="text-xs text-gray-500 dark:text-slate-400">
            Showing <strong className="text-gray-900 dark:text-slate-100">{filteredStudents.length}</strong> of {students.length} students
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns as any}
          data={filteredStudents}
          searchable
          searchPlaceholder="Search by name, roll number, or skills..."
          pageSize={10}
        />
      </div>

      {/* Student Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Student Academic Dossier"
        size="lg"
        footer={
          selectedStudent ? (
            <div className="flex items-center justify-between w-full">
              <Button
                variant={selectedStudent.verified ? 'outline' : 'primary'}
                onClick={() => handleVerifyToggle(selectedStudent.id)}
              >
                {selectedStudent.verified ? 'Revoke Academic Verification' : 'Verify Student Record'}
              </Button>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
            </div>
          ) : undefined
        }
      >
        {selectedStudent && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-gray-100 dark:border-slate-800 pb-5">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-sm">
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">{selectedStudent.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selectedStudent.email} · {selectedStudent.phone}</p>
                <div className="flex items-center gap-2 mt-2">
                  {statusBadge(selectedStudent.status)}
                  {selectedStudent.verified ? (
                    <span className="text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full font-medium">Verified</span>
                  ) : (
                    <span className="text-xs bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">Pending Verification</span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-100 dark:border-slate-700/60">
                <span className="text-xs text-gray-500 dark:text-slate-400">Branch</span>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 mt-1">{selectedStudent.branch}</div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-100 dark:border-slate-700/60">
                <span className="text-xs text-gray-500 dark:text-slate-400">CGPA</span>
                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">{selectedStudent.cgpa} / 10.0</div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-100 dark:border-slate-700/60">
                <span className="text-xs text-gray-500 dark:text-slate-400">Active Backlogs</span>
                <div className={`text-sm font-semibold mt-1 ${selectedStudent.backlogs === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {selectedStudent.backlogs}
                </div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-100 dark:border-slate-700/60">
                <span className="text-xs text-gray-500 dark:text-slate-400">Graduation Year</span>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 mt-1">{selectedStudent.graduationYear}</div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-800 dark:text-slate-200 mb-2">Technical Skills & Competencies</h4>
              <div className="flex flex-wrap gap-2">
                {selectedStudent.skills.map((skill) => (
                  <span key={skill} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-medium border border-blue-200 dark:border-blue-800/40">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default InstitutionStudents;