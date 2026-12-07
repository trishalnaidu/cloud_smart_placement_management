import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockInstitutions } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { statusBadge } from '../../components/ui/Badge';
import { CheckCircle2, Eye, Building2, Users, MapPin, Mail, Phone, Plus } from 'lucide-react';

const InstitutionManagement: React.FC = () => {
  const [institutions, setInstitutions] = useState(mockInstitutions);
  const [selected, setSelected] = useState<typeof mockInstitutions[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newInst, setNewInst] = useState({
    name: '',
    code: '',
    type: 'Autonomous Engineering College',
    location: '',
    affiliation: 'State Technical University',
    contactPerson: '',
    email: '',
    phone: '',
    students: 2500,
  });

  const handleApprove = (id: string) => {
    setInstitutions(prev => prev.map(i => i.id === id ? { ...i, status: 'active' as const } : i));
    setModalOpen(false);
  };

  const handleSuspend = (id: string) => {
    setInstitutions(prev => prev.map(i => i.id === id ? { ...i, status: 'inactive' as const } : i));
    setModalOpen(false);
  };

  const handleCreateInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInst.name || !newInst.code) return;
    const created = {
      id: `inst-${Date.now()}`,
      name: newInst.name,
      code: newInst.code,
      type: newInst.type,
      location: newInst.location || 'Bangalore, Karnataka',
      affiliation: newInst.affiliation,
      contactPerson: newInst.contactPerson || 'TPO Head',
      email: newInst.email || `tpo@${newInst.code.toLowerCase()}.edu`,
      phone: newInst.phone || '+91 98765 43210',
      status: 'pending' as const,
      students: Number(newInst.students) || 1000,
      placedStudents: 0,
    };
    setInstitutions(prev => [created, ...prev]);
    setAddModalOpen(false);
    setNewInst({
      name: '',
      code: '',
      type: 'Autonomous Engineering College',
      location: '',
      affiliation: 'State Technical University',
      contactPerson: '',
      email: '',
      phone: '',
      students: 2500,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Institution Management</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">
              {institutions.filter(i => i.status === 'active').length} active ·
              {institutions.filter(i => i.status === 'pending').length} pending approval
            </p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setAddModalOpen(true)}>Add Institution</Button>
        </div>

        {/* Pending Approvals */}
        {institutions.filter(i => i.status === 'pending').length > 0 && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-xl p-4">
            <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-3 flex items-center gap-2">
              <span>⏳</span> Pending Approvals
            </h3>
            <div className="space-y-2">
              {institutions.filter(i => i.status === 'pending').map(inst => (
                <div key={inst.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-lg border border-amber-100 dark:border-slate-800 gap-3">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-slate-100">{inst.name}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-400">{inst.location} · {inst.contactPerson}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" icon={<Eye className="w-3 h-3" />} onClick={() => { setSelected(inst); setModalOpen(true); }}>Review</Button>
                    <Button size="sm" onClick={() => handleApprove(inst.id)}>Approve</Button>
                    <Button size="sm" variant="danger" onClick={() => handleSuspend(inst.id)}>Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {institutions.map(inst => (
            <div key={inst.id} className={`bg-white dark:bg-slate-900 rounded-xl border shadow-sm p-5 hover:shadow-md transition-all ${inst.status === 'pending' ? 'border-amber-200 dark:border-amber-800/40' : 'border-gray-100 dark:border-slate-800'}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{inst.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400">{inst.code} · {inst.affiliation}</p>
                  </div>
                </div>
                {statusBadge(inst.status)}
              </div>

              <div className="space-y-1.5 mb-4 text-xs text-gray-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />{inst.location}</div>
                <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />{inst.students.toLocaleString()} students</div>
                <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />{inst.email}</div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="flex-1 justify-center" onClick={() => { setSelected(inst); setModalOpen(true); }}>
                  <Eye className="w-3.5 h-3.5 mr-1" /> View
                </Button>
                {inst.status === 'pending' && (
                  <Button size="sm" className="flex-1 justify-center" onClick={() => handleApprove(inst.id)}>Approve</Button>
                )}
                {inst.status === 'active' && (
                  <Button size="sm" variant="danger" className="flex-1 justify-center" onClick={() => handleSuspend(inst.id)}>Suspend</Button>
                )}
                {inst.status === 'inactive' && (
                  <Button size="sm" variant="outline" className="flex-1 justify-center" onClick={() => handleApprove(inst.id)}>Reactivate</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Institution Details"
        size="md"
        footer={
          selected ? (
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>Close</Button>
              {selected.status !== 'active' && <Button onClick={() => handleApprove(selected.id)}>Approve</Button>}
              {selected.status === 'active' && <Button variant="danger" onClick={() => handleSuspend(selected.id)}>Suspend</Button>}
            </>
          ) : undefined
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-xl">{selected.code.charAt(0)}</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg">{selected.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selected.code} · {selected.type}</p>
                {statusBadge(selected.status)}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Location', value: selected.location },
                { label: 'Students', value: selected.students.toLocaleString() },
                { label: 'Affiliation', value: selected.affiliation },
                { label: 'Contact Person', value: selected.contactPerson },
                { label: 'Email', value: selected.email },
                { label: 'Phone', value: selected.phone },
              ].map(({ label, value }) => (
                <div key={label} className="bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-500 dark:text-slate-400">{label}</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Add Institution Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Register New Institution"
        size="md"
      >
        <form onSubmit={handleCreateInstitution} className="space-y-4">
          <div>
            <label className="form-label">Institution Name</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. National Institute of Technology"
              value={newInst.name}
              onChange={(e) => setNewInst({ ...newInst, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">College Code</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. NITK"
                value={newInst.code}
                onChange={(e) => setNewInst({ ...newInst, code: e.target.value })}
              />
            </div>
            <div>
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="City, State"
                value={newInst.location}
                onChange={(e) => setNewInst({ ...newInst, location: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Contact Person (TPO)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Prof. Name"
                value={newInst.contactPerson}
                onChange={(e) => setNewInst({ ...newInst, contactPerson: e.target.value })}
              />
            </div>
            <div>
              <label className="form-label">Official Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="tpo@college.edu"
                value={newInst.email}
                onChange={(e) => setNewInst({ ...newInst, email: e.target.value })}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" type="button" onClick={() => setAddModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Institution</Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default InstitutionManagement;
