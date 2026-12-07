import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockJobs } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { statusBadge } from '../../components/ui/Badge';
import { Plus, Trash2, Eye, Users, Calendar, MapPin } from 'lucide-react';
import { Job } from '../../types';

const JobManagement: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [createModal, setCreateModal] = useState(false);
  const [previewJob, setPreviewJob] = useState<Job | null>(null);
  const [form, setForm] = useState({
    title: '', location: '', type: 'Full-time', package: '', description: '',
    minCGPA: '7.0', maxBacklogs: '0', deadline: '', skills: '', branches: '',
  });

  const handleCreate = () => {
    if (!form.title) return;
    const newJob: Job = {
      id: `j${Date.now()}`,
      title: form.title,
      company: 'Google India',
      location: form.location || 'Bangalore, India',
      type: form.type as Job['type'],
      package: form.package || '₹20-30 LPA',
      description: form.description || 'Join our engineering team to build scalable systems.',
      requirements: ['Strong problem-solving and coding fundamentals'],
      skills: form.skills ? form.skills.split(',').map(s => s.trim()) : ['Python', 'Java'],
      eligibility: {
        branches: form.branches ? form.branches.split(',').map(b => b.trim()) : ['Computer Science', 'Information Technology'],
        minCGPA: parseFloat(form.minCGPA) || 7.0,
        maxBacklogs: parseInt(form.maxBacklogs) || 0,
        graduationYear: [2025],
      },
      postedDate: new Date().toISOString().split('T')[0],
      deadline: form.deadline || '2025-05-30',
      status: 'active',
      applicants: 0,
    };
    setJobs(prev => [newJob, ...prev]);
    setCreateModal(false);
    setForm({
      title: '', location: '', type: 'Full-time', package: '', description: '',
      minCGPA: '7.0', maxBacklogs: '0', deadline: '', skills: '', branches: '',
    });
  };

  const handleDelete = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: j.status === 'active' ? 'closed' : 'active' } : j));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Job Postings</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">{jobs.length} total positions · {jobs.filter(j => j.status === 'active').length} active</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setCreateModal(true)}>Post New Job</Button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {jobs.map(job => (
            <div key={job.id} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-950/70 flex items-center justify-center flex-shrink-0">
                    <span className="text-violet-700 dark:text-violet-300 font-bold text-lg">G</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-gray-900 dark:text-slate-100">{job.title}</h3>
                      {statusBadge(job.status)}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{job.company}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-slate-400">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{job.applicants} applicants</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Deadline: {job.deadline}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-green-600 dark:text-emerald-400">{job.package}</span>
                  <Button size="sm" variant="ghost" icon={<Eye className="w-3.5 h-3.5" />} onClick={() => setPreviewJob(job)}>Preview</Button>
                  <Button
                    size="sm"
                    variant={job.status === 'active' ? 'secondary' : 'outline'}
                    onClick={() => handleToggleStatus(job.id)}
                  >
                    {job.status === 'active' ? 'Close' : 'Reopen'}
                  </Button>
                  <Button size="sm" variant="danger" icon={<Trash2 className="w-3.5 h-3.5" />} onClick={() => handleDelete(job.id)} />
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800 flex flex-wrap gap-2 items-center">
                <span className="text-xs text-gray-500 dark:text-slate-400">Skills:</span>
                {job.skills.slice(0, 4).map(s => (
                  <span key={s} className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 px-2 py-0.5 rounded-full border border-gray-200 dark:border-slate-700">{s}</span>
                ))}
                {job.skills.length > 4 && <span className="text-xs text-gray-500 dark:text-slate-400">+{job.skills.length - 4} more</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Job Modal */}
      <Modal
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
        title="Post New Job"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateModal(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Post Job</Button>
          </>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="form-label">Job Title *</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="form-input" placeholder="e.g. Software Development Engineer" />
          </div>
          <div>
            <label className="form-label">Location</label>
            <input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="form-input" placeholder="e.g. Bangalore" />
          </div>
          <div>
            <label className="form-label">Job Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="form-select">
              <option>Full-time</option>
              <option>Internship</option>
              <option>Contract</option>
            </select>
          </div>
          <div>
            <label className="form-label">Package/Stipend</label>
            <input value={form.package} onChange={e => setForm(f => ({ ...f, package: e.target.value }))} className="form-input" placeholder="e.g. ₹25-35 LPA" />
          </div>
          <div>
            <label className="form-label">Application Deadline</label>
            <input type="date" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} className="form-input" />
          </div>
          <div>
            <label className="form-label">Minimum CGPA</label>
            <input type="number" step="0.1" min="0" max="10" value={form.minCGPA} onChange={e => setForm(f => ({ ...f, minCGPA: e.target.value }))} className="form-input" />
          </div>
          <div>
            <label className="form-label">Maximum Backlogs</label>
            <input type="number" min="0" value={form.maxBacklogs} onChange={e => setForm(f => ({ ...f, maxBacklogs: e.target.value }))} className="form-input" />
          </div>
          <div className="md:col-span-2">
            <label className="form-label">Required Skills (comma separated)</label>
            <input value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} className="form-input" placeholder="e.g. Java, Python, React, AWS" />
          </div>
          <div className="md:col-span-2">
            <label className="form-label">Eligible Branches (comma separated)</label>
            <input value={form.branches} onChange={e => setForm(f => ({ ...f, branches: e.target.value }))} className="form-input" placeholder="e.g. Computer Science, Information Technology" />
          </div>
          <div className="md:col-span-2">
            <label className="form-label">Job Description</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="form-input resize-none" rows={3} placeholder="Describe the role and responsibilities..." />
          </div>
        </div>
      </Modal>

      {/* Preview Modal */}
      <Modal
        isOpen={!!previewJob}
        onClose={() => setPreviewJob(null)}
        title="Job Preview"
        size="md"
        footer={<Button onClick={() => setPreviewJob(null)}>Close</Button>}
      >
        {previewJob && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-slate-100">{previewJob.title}</h3>
              <p className="text-gray-500 dark:text-slate-400">{previewJob.company} · {previewJob.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                <p className="text-xs text-gray-500 dark:text-slate-400">Type</p>
                <p className="font-medium text-gray-900 dark:text-slate-100">{previewJob.type}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                <p className="text-xs text-gray-500 dark:text-slate-400">Package</p>
                <p className="font-medium text-green-600 dark:text-emerald-400">{previewJob.package}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                <p className="text-xs text-gray-500 dark:text-slate-400">Min CGPA</p>
                <p className="font-medium text-gray-900 dark:text-slate-100">{previewJob.eligibility.minCGPA}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                <p className="text-xs text-gray-500 dark:text-slate-400">Max Backlogs</p>
                <p className="font-medium text-gray-900 dark:text-slate-100">{previewJob.eligibility.maxBacklogs}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">{previewJob.description}</p>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default JobManagement;