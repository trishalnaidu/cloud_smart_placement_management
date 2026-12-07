import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockRecruitmentDrives } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { statusBadge } from '../../components/ui/Badge';
import { Calendar, MapPin, Users, Plus, Building2, ChevronRight } from 'lucide-react';

const DrivesPage: React.FC = () => {
  const [createModal, setCreateModal] = useState(false);
  const [drives, setDrives] = useState(mockRecruitmentDrives);
  const [selectedDrive, setSelectedDrive] = useState<typeof mockRecruitmentDrives[0] | null>(null);
  const [form, setForm] = useState({ title: '', company: '', date: '', venue: '', roles: '' });

  const handleCreate = () => {
    if (!form.title || !form.company) return;
    const newDrive = {
      id: `rd${drives.length + 1}`,
      title: form.title,
      company: form.company,
      date: form.date || '2025-04-10',
      venue: form.venue || 'Main Campus Auditorium',
      status: 'upcoming' as const,
      registeredStudents: 0,
      selectedStudents: 0,
      roles: form.roles ? form.roles.split(',').map(r => r.trim()) : ['Software Engineer'],
    };
    setDrives(prev => [newDrive, ...prev]);
    setCreateModal(false);
    setForm({ title: '', company: '', date: '', venue: '', roles: '' });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Recruitment Drives</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Manage and coordinate campus recruitment events</p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setCreateModal(true)}>
            Schedule Drive
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {drives.map(drive => (
            <div key={drive.id} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm border-l-4 p-5 hover:shadow-md transition-all" style={{ borderLeftColor: drive.status === 'upcoming' ? '#3b82f6' : drive.status === 'ongoing' ? '#10b981' : '#9ca3af' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-slate-100">{drive.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-slate-400">{drive.company}</p>
                  </div>
                </div>
                {statusBadge(drive.status)}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3 text-xs text-gray-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gray-400" />{drive.date}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gray-400" />{drive.venue.split(',')[0]}</span>
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-gray-400" />{drive.registeredStudents} Registered</span>
                {drive.status === 'completed' && (
                  <span className="flex items-center gap-1.5 text-green-600 dark:text-emerald-400 font-medium">✓ {drive.selectedStudents} Selected</span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {drive.roles.map(role => (
                  <span key={role} className="text-xs bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 px-2 py-0.5 rounded-full border border-gray-200 dark:border-slate-700">{role}</span>
                ))}
              </div>

              <button
                onClick={() => setSelectedDrive(drive)}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium flex items-center gap-1"
              >
                View Details <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Modal */}
      <Modal
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
        title="Schedule Recruitment Drive"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateModal(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Create Drive</Button>
          </>
        }
      >
        <div className="space-y-4">
          {[
            { label: 'Drive Title', field: 'title', placeholder: 'e.g. Google Campus Drive 2025' },
            { label: 'Company Name', field: 'company', placeholder: 'e.g. Google India' },
            { label: 'Date', field: 'date', type: 'date' },
            { label: 'Venue', field: 'venue', placeholder: 'e.g. Main Auditorium, IIT Delhi' },
            { label: 'Roles (comma separated)', field: 'roles', placeholder: 'e.g. SDE, Data Analyst, PM' },
          ].map(({ label, field, placeholder, type }) => (
            <div key={field}>
              <label className="form-label">{label}</label>
              <input
                type={type || 'text'}
                value={form[field as keyof typeof form]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                placeholder={placeholder}
                className="form-input"
              />
            </div>
          ))}
        </div>
      </Modal>

      {/* Drive Details Modal */}
      <Modal
        isOpen={!!selectedDrive}
        onClose={() => setSelectedDrive(null)}
        title="Drive Details"
        size="md"
        footer={<Button variant="secondary" onClick={() => setSelectedDrive(null)}>Close</Button>}
      >
        {selectedDrive && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/70 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg">{selectedDrive.title}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selectedDrive.company}</p>
                {statusBadge(selectedDrive.status)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Date</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedDrive.date}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Venue</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedDrive.venue}</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Registrations</span>
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{selectedDrive.registeredStudents} Candidates</p>
              </div>
              <div className="bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <span className="text-xs text-gray-500 dark:text-slate-400">Selected</span>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{selectedDrive.selectedStudents} Hired</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-slate-400 mb-2">Offered Roles</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedDrive.roles.map(r => (
                  <span key={r} className="text-xs bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800/40">{r}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default DrivesPage;