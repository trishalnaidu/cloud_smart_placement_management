import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockJobs } from '../../data/mockData';
import { getAllStudents } from '../../services/studentStore';
import { DataTable } from '../../components/ui/DataTable';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Student } from '../../types';
import { Zap, CheckCircle2, XCircle, Eye, Download, Filter } from 'lucide-react';

const CandidatesPage: React.FC = () => {
  const [cgpaFilter, setCgpaFilter] = useState('0');
  const [branchFilter, setBranchFilter] = useState('all');
  const [backlogFilter, setBacklogFilter] = useState('10');
  const [selectedJob, setSelectedJob] = useState('all');
  const [selectedCandidate, setSelectedCandidate] = useState<Student | null>(null);

  const students = getAllStudents();

  // Filter candidates
  const candidates = students.filter(s => {
    return (
      s.cgpa >= parseFloat(cgpaFilter) &&
      s.backlogs <= parseInt(backlogFilter) &&
      (branchFilter === 'all' || s.branch === branchFilter) &&
      s.verified
    );
  });

  const handleExportList = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(candidates, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `matched_candidates_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const columns = [
    { key: 'name', title: 'Candidate', render: (_: unknown, row: Student) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-violet-100 dark:bg-violet-950/70 flex items-center justify-center text-violet-700 dark:text-violet-300 font-bold text-sm">{row.name.charAt(0)}</div>
        <div>
          <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">{row.email}</p>
        </div>
      </div>
    )},
    { key: 'branch', title: 'Branch', sortable: true },
    { key: 'institution', title: 'Institution', sortable: true },
    { key: 'cgpa', title: 'CGPA', sortable: true, render: (val: unknown) => (
      <span className={`font-bold ${Number(val) >= 8.5 ? 'text-green-600 dark:text-emerald-400' : Number(val) >= 7 ? 'text-blue-600 dark:text-blue-400' : 'text-amber-600 dark:text-amber-400'}`}>{String(val)}</span>
    )},
    { key: 'backlogs', title: 'Backlogs', render: (val: unknown) => (
      <span className={Number(val) === 0 ? 'text-green-600 dark:text-emerald-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium'}>{String(val)}</span>
    )},
    { key: 'skills', title: 'Skills', render: (val: unknown) => (
      <div className="flex flex-wrap gap-1 max-w-[200px]">
        {(val as string[]).slice(0, 2).map(s => (
          <span key={s} className="text-xs bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-900">{s}</span>
        ))}
        {(val as string[]).length > 2 && <span className="text-xs text-gray-500 dark:text-slate-400">+{(val as string[]).length - 2}</span>}
      </div>
    )},
    { key: 'verified', title: 'Verified', render: (val: unknown) => val ? (
      <CheckCircle2 className="w-4 h-4 text-green-500 dark:text-emerald-400" />
    ) : (
      <XCircle className="w-4 h-4 text-red-400" />
    )},
    { key: 'actions', title: '', render: (_: unknown, row: Student) => (
      <Button size="sm" variant="outline" icon={<Eye className="w-3 h-3" />} onClick={() => setSelectedCandidate(row)}>
        View Profile
      </Button>
    )},
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Candidate Matching</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">
              <span className="text-green-600 dark:text-emerald-400 font-medium flex items-center gap-1 inline-flex">
                <Zap className="w-3.5 h-3.5" /> Smart Filter
              </span> {candidates.length} verified candidates match your criteria
            </p>
          </div>
          <Button variant="secondary" icon={<Download className="w-4 h-4" />} onClick={handleExportList}>
            Export List
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4 flex items-center gap-2">
            <Filter className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Eligibility Filters
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="form-label">Minimum CGPA</label>
              <select value={cgpaFilter} onChange={e => setCgpaFilter(e.target.value)} className="form-select">
                {['0', '6', '6.5', '7', '7.5', '8', '8.5', '9'].map(v => (
                  <option key={v} value={v}>{v === '0' ? 'No minimum' : `≥ ${v}`}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Branch</label>
              <select value={branchFilter} onChange={e => setBranchFilter(e.target.value)} className="form-select">
                <option value="all">All Branches</option>
                {['Computer Science', 'Electronics', 'Mechanical', 'Information Technology', 'Electrical'].map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Max Backlogs</label>
              <select value={backlogFilter} onChange={e => setBacklogFilter(e.target.value)} className="form-select">
                {['0', '1', '2', '3', '10'].map(v => (
                  <option key={v} value={v}>{v === '10' ? 'Any' : `≤ ${v}`}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Target Job Role</label>
              <select value={selectedJob} onChange={e => setSelectedJob(e.target.value)} className="form-select">
                <option value="all">Any Position</option>
                {mockJobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-4 p-3 bg-green-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between border border-green-200 dark:border-emerald-800/40">
            <span className="text-sm text-green-700 dark:text-emerald-300 font-medium">
              <Zap className="w-4 h-4 inline mr-1" />
              {candidates.length} candidates match the current filters
            </span>
            <button onClick={() => { setCgpaFilter('0'); setBranchFilter('all'); setBacklogFilter('10'); setSelectedJob('all'); }}
              className="text-xs text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 underline">
              Reset Filters
            </button>
          </div>
        </div>

        <DataTable
          columns={columns as any}
          data={candidates}
          searchable
          searchPlaceholder="Search candidates..."
          pageSize={8}
        />
      </div>

      {/* Candidate Profile Modal */}
      <Modal
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        title="Candidate Profile"
        size="md"
        footer={<Button variant="secondary" onClick={() => setSelectedCandidate(null)}>Close</Button>}
      >
        {selectedCandidate && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-violet-600 flex items-center justify-center text-white text-xl font-bold">
                {selectedCandidate.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg">{selectedCandidate.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selectedCandidate.email} · {selectedCandidate.institution}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-slate-400">Branch</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedCandidate.branch}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-slate-400">CGPA</p>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{selectedCandidate.cgpa} / 10.0</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-slate-400">Active Backlogs</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedCandidate.backlogs}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-slate-400">Graduation Year</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedCandidate.graduationYear}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-slate-400 mb-2">Technical Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedCandidate.skills.map(s => (
                  <span key={s} className="text-xs bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800/40">{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default CandidatesPage;