import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockJobs } from '../../data/mockData';
import { getStudentProfile } from '../../services/studentStore';
import { getApplications, addApplication } from '../../services/applicationStore';
import { Badge, statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Student, Job, Application } from '../../types';
import {
  Search, Filter, MapPin, Calendar, Briefcase, Users,
  CheckCircle2, XCircle, ArrowRight, Zap, BookOpen, AlertCircle
} from 'lucide-react';

export const JobsPage: React.FC = () => {
  const [student, setStudent] = useState<Student>(getStudentProfile);
  const [search, setSearch] = useState('');
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(mockJobs[0]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(() => {
    const apps = getApplications();
    return apps.filter(a => a.studentId === student.id || a.studentId === 's001').map(a => a.jobId);
  });
  const [applyModal, setApplyModal] = useState(false);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    const handleStudent = (e: Event) => {
      const custom = e as CustomEvent<Student>;
      if (custom.detail) setStudent(custom.detail);
    };
    const handleApps = (e: Event) => {
      const custom = e as CustomEvent<Application[]>;
      if (custom.detail) {
        setAppliedJobIds(custom.detail.filter(a => a.studentId === student.id || a.studentId === 's001').map(a => a.jobId));
      }
    };

    window.addEventListener('cspm_student_updated', handleStudent);
    window.addEventListener('cspm_applications_updated', handleApps);
    return () => {
      window.removeEventListener('cspm_student_updated', handleStudent);
      window.removeEventListener('cspm_applications_updated', handleApps);
    };
  }, [student.id]);

  const checkEligibility = (job: Job) => {
    const branchMatch = job.eligibility.branches.includes(student.branch);
    const cgpaMatch = job.eligibility.minCGPA <= student.cgpa;
    const backlogMatch = job.eligibility.maxBacklogs >= student.backlogs;
    const yearMatch = job.eligibility.graduationYear.includes(student.graduationYear);
    return branchMatch && cgpaMatch && backlogMatch && yearMatch;
  };

  const filtered = mockJobs.filter(job => {
    const matchSearch = !search || job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchBranch = filterBranch === 'all' || job.eligibility.branches.includes(filterBranch);
    const matchType = filterType === 'all' || job.type === filterType;
    return matchSearch && matchBranch && matchType;
  });

  const handleApplyClick = (job: Job) => {
    setApplyJob(job);
    setApplyModal(true);
    setApplySuccess(false);
  };

  const confirmApply = () => {
    if (applyJob) {
      const newApp: Application = {
        id: `a${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        jobId: applyJob.id,
        jobTitle: applyJob.title,
        company: applyJob.company,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'applied',
        round: 'Application Screening',
      };
      addApplication(newApp);
      setAppliedJobIds(prev => [...prev, applyJob.id]);
      setApplySuccess(true);
      setTimeout(() => {
        setApplyModal(false);
        setApplyJob(null);
      }, 1800);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Active Recruitment Drives</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">
              {filtered.length} positions available • {filtered.filter(checkEligibility).length} matching your current profile
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5 shadow-xs">
              <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Smart Match Engine Active
            </span>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 transition-colors">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search drives, companies, or skills..."
                className="w-full pl-9 pr-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[130px]"
            >
              <option value="all">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
            <select
              value={filterBranch}
              onChange={e => setFilterBranch(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[160px]"
            >
              <option value="all">All Branches</option>
              {['Computer Science', 'Electronics', 'Mechanical', 'Information Technology', 'Electrical'].map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            {(search || filterBranch !== 'all' || filterType !== 'all') && (
              <button
                onClick={() => { setSearch(''); setFilterBranch('all'); setFilterType('all'); }}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Job Cards Stream */}
          <div className="lg:col-span-2 space-y-4">
            {filtered.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-dashed border-gray-200 dark:border-slate-800 p-12 text-center text-gray-500 dark:text-slate-400">
                <Briefcase className="w-10 h-10 mx-auto text-gray-300 dark:text-slate-600 mb-2" />
                <p className="text-sm font-medium">No job drives match your current search criteria.</p>
              </div>
            ) : (
              filtered.map(job => {
                const eligible = checkEligibility(job);
                const applied = appliedJobIds.includes(job.id);
                const isSelected = selectedJob?.id === job.id;

                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`bg-white dark:bg-slate-900 rounded-xl border shadow-sm p-5 cursor-pointer transition-all hover:shadow-md ${
                      isSelected
                        ? 'border-blue-500 dark:border-blue-500 ring-2 ring-blue-100 dark:ring-blue-950'
                        : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-xs">
                        {job.company.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base">{job.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{job.company}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {eligible ? (
                              <span className="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Eligible
                              </span>
                            ) : (
                              <span className="text-xs bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/80 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                                <XCircle className="w-3.5 h-3.5" /> Ineligible
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs text-gray-500 dark:text-slate-400">
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                          <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{job.type}</span>
                          <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{job.applicants} applicants</span>
                          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />Deadline: {job.deadline}</span>
                        </div>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-slate-800/80">
                          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{job.package}</span>
                          {applied ? (
                            <span className="text-xs text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-lg">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Application Sent
                            </span>
                          ) : (
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (eligible) handleApplyClick(job);
                              }}
                              disabled={!eligible}
                            >
                              {eligible ? 'Apply for Position' : 'Criteria Not Met'}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Job Detail & Criteria Audit Side Panel */}
          <div className="lg:col-span-1">
            {selectedJob ? (
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm sticky top-4 p-5 space-y-4 transition-colors">
                <div className="flex items-start gap-3 pb-3 border-b border-gray-100 dark:border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-xs">
                    {selectedJob.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-slate-100 text-base leading-snug">{selectedJob.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{selectedJob.company} • {selectedJob.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-gray-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-gray-100 dark:border-slate-800">
                    <span className="text-[11px] text-gray-400 dark:text-slate-500 block">Compensation</span>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{selectedJob.package}</span>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-gray-100 dark:border-slate-800">
                    <span className="text-[11px] text-gray-400 dark:text-slate-500 block">Job Mode</span>
                    <span className="text-xs font-semibold text-gray-800 dark:text-slate-200">{selectedJob.type}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1.5">Overview</h4>
                  <p className="text-xs text-gray-600 dark:text-slate-300 leading-relaxed">{selectedJob.description}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-2">Automated Match Verification</h4>
                  <div className="space-y-2 text-xs bg-gray-50 dark:bg-slate-800/60 p-3 rounded-xl border border-gray-100 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Min CGPA Required: {selectedJob.eligibility.minCGPA}</span>
                      <span className={`font-semibold ${student.cgpa >= selectedJob.eligibility.minCGPA ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                        {student.cgpa >= selectedJob.eligibility.minCGPA ? `✓ ${student.cgpa}` : `✗ ${student.cgpa}`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Max Backlogs: {selectedJob.eligibility.maxBacklogs}</span>
                      <span className={`font-semibold ${student.backlogs <= selectedJob.eligibility.maxBacklogs ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                        {student.backlogs <= selectedJob.eligibility.maxBacklogs ? `✓ ${student.backlogs}` : `✗ ${student.backlogs}`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-400">Target Stream</span>
                      <span className={`font-semibold ${selectedJob.eligibility.branches.includes(student.branch) ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                        {selectedJob.eligibility.branches.includes(student.branch) ? '✓ Eligible' : '✗ Ineligible'}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-2">Key Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map(sk => {
                      const hasSkill = student.skills.includes(sk);
                      return (
                        <span
                          key={sk}
                          className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                            hasSkill
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                              : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400'
                          }`}
                        >
                          {sk} {hasSkill ? '✓' : ''}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  {appliedJobIds.includes(selectedJob.id) ? (
                    <div className="w-full text-center py-2.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-medium border border-emerald-200 dark:border-emerald-800 flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Application Under Review
                    </div>
                  ) : (
                    <Button
                      className="w-full justify-center"
                      disabled={!checkEligibility(selectedJob)}
                      onClick={() => handleApplyClick(selectedJob)}
                    >
                      {checkEligibility(selectedJob) ? 'Apply Now' : 'Eligibility Not Met'}
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-dashed border-gray-200 dark:border-slate-800 p-8 text-center text-gray-500 dark:text-slate-400">
                <BookOpen className="w-8 h-8 mx-auto text-gray-300 dark:text-slate-600 mb-2" />
                <p className="text-xs">Select any job on the left to inspect eligibility breakdown.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apply Confirmation Modal */}
      <Modal
        isOpen={applyModal}
        onClose={() => setApplyModal(false)}
        title="Confirm Campus Job Application"
        size="md"
        footer={
          !applySuccess ? (
            <>
              <Button variant="secondary" onClick={() => setApplyModal(false)}>Cancel</Button>
              <Button onClick={confirmApply}>Confirm & Submit</Button>
            </>
          ) : undefined
        }
      >
        {applySuccess ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3 shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Application Successfully Submitted!</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Your profile, academic record ({student.cgpa} CGPA), and resume have been securely forwarded to {applyJob?.company}.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-700 dark:text-slate-300">
              You are applying for the following verified campus drive:
            </p>
            <div className="p-4 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 rounded-xl">
              <div className="font-bold text-gray-900 dark:text-slate-100 text-sm">{applyJob?.title}</div>
              <div className="text-xs text-blue-700 dark:text-blue-300 mt-0.5">{applyJob?.company} • {applyJob?.location}</div>
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-2">{applyJob?.package}</div>
            </div>
            <div className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
              ✓ Automated data sharing will forward your verified roll number ({student.rollNumber}) and college transcript to recruiter HR.
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default JobsPage;
