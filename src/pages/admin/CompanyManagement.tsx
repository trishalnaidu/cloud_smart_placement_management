import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockCompanies } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { statusBadge } from '../../components/ui/Badge';
import { DataTable } from '../../components/ui/DataTable';
import { Building2, Eye, Briefcase, Users, Plus } from 'lucide-react';

const CompanyManagement: React.FC = () => {
  const [companies, setCompanies] = useState(mockCompanies);
  const [selected, setSelected] = useState<typeof mockCompanies[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: '',
    industry: 'Software & Technology',
    location: '',
    website: '',
    size: '1,000-5,000',
    contactPerson: '',
    email: '',
    description: '',
  });

  const handleApprove = (id: string) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, status: 'active' as const } : c));
    setModalOpen(false);
  };

  const handleSuspend = (id: string) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, status: 'inactive' as const } : c));
    setModalOpen(false);
  };

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.name) return;
    const created = {
      id: `comp-${Date.now()}`,
      name: newCompany.name,
      industry: newCompany.industry,
      location: newCompany.location || 'Bangalore, India',
      website: newCompany.website || `https://${newCompany.name.toLowerCase().replace(/\s+/g, '')}.com`,
      size: newCompany.size,
      contactPerson: newCompany.contactPerson || 'Recruiting Head',
      email: newCompany.email || `careers@${newCompany.name.toLowerCase().replace(/\s+/g, '')}.com`,
      phone: '+91 80 4000 0000',
      status: 'pending' as const,
      description: newCompany.description || `${newCompany.name} is a global leader in ${newCompany.industry}.`,
      jobsPosted: 1,
      hiresThisYear: 0,
    };
    setCompanies(prev => [created, ...prev]);
    setAddModalOpen(false);
    setNewCompany({
      name: '',
      industry: 'Software & Technology',
      location: '',
      website: '',
      size: '1,000-5,000',
      contactPerson: '',
      email: '',
      description: '',
    });
  };

  const columns = [
    { key: 'name', title: 'Company', render: (_: unknown, row: typeof mockCompanies[0]) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-950/60 flex items-center justify-center text-violet-700 dark:text-violet-300 font-bold text-sm">{row.name.charAt(0)}</div>
        <div>
          <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{row.name}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">{row.industry}</p>
        </div>
      </div>
    )},
    { key: 'location', title: 'Location', sortable: true },
    { key: 'size', title: 'Size' },
    { key: 'jobsPosted', title: 'Jobs Posted', sortable: true, render: (val: unknown) => (
      <span className="font-semibold text-blue-600 dark:text-blue-400">{String(val)}</span>
    )},
    { key: 'hiresThisYear', title: 'Hires (YTD)', sortable: true, render: (val: unknown) => (
      <span className="font-semibold text-green-600 dark:text-emerald-400">{String(val)}</span>
    )},
    { key: 'status', title: 'Status', render: (val: unknown) => statusBadge(String(val)) },
    { key: 'actions', title: 'Actions', render: (_: unknown, row: typeof mockCompanies[0]) => (
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="ghost" icon={<Eye className="w-3 h-3" />} onClick={() => { setSelected(row); setModalOpen(true); }}>View</Button>
        {row.status === 'pending' && <Button size="sm" onClick={() => handleApprove(row.id)}>Approve</Button>}
        {row.status === 'active' && <Button size="sm" variant="danger" onClick={() => handleSuspend(row.id)}>Suspend</Button>}
        {row.status === 'inactive' && <Button size="sm" variant="outline" onClick={() => handleApprove(row.id)}>Reactivate</Button>}
      </div>
    )},
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Company Management</h1>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">
              {companies.filter(c => c.status === 'active').length} active ·
              {companies.filter(c => c.status === 'pending').length} pending approval
            </p>
          </div>
          <Button icon={<Plus className="w-4 h-4" />} onClick={() => setAddModalOpen(true)}>Add Company</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Companies', value: companies.length, icon: <Building2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />, bg: 'bg-violet-50 dark:bg-violet-950/40' },
            { label: 'Jobs Posted', value: companies.reduce((s, c) => s + c.jobsPosted, 0), icon: <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-50 dark:bg-blue-950/40' },
            { label: 'Total Hires (YTD)', value: companies.reduce((s, c) => s + c.hiresThisYear, 0).toLocaleString(), icon: <Users className="w-5 h-5 text-green-600 dark:text-emerald-400" />, bg: 'bg-green-50 dark:bg-emerald-950/40' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 flex items-center gap-3">
              <div className={`${s.bg} p-2.5 rounded-xl`}>{s.icon}</div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{s.value}</p>
                <p className="text-sm text-gray-500 dark:text-slate-400">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <DataTable
          columns={columns as any}
          data={companies}
          searchable
          searchPlaceholder="Search companies..."
          pageSize={8}
        />
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Company Details"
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
              <div className="w-14 h-14 rounded-xl bg-violet-100 dark:bg-violet-950/60 flex items-center justify-center text-violet-700 dark:text-violet-300 font-bold text-xl">{selected.name.charAt(0)}</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-slate-100 text-lg">{selected.name}</h3>
                <p className="text-sm text-gray-500 dark:text-slate-400">{selected.industry}</p>
                {statusBadge(selected.status)}
              </div>
            </div>
            <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">{selected.description}</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Location', value: selected.location },
                { label: 'Size', value: selected.size },
                { label: 'Website', value: selected.website },
                { label: 'Contact', value: selected.contactPerson },
                { label: 'Email', value: selected.email },
                { label: 'Jobs Posted', value: selected.jobsPosted.toString() },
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

      {/* Add Company Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Register New Company Partner"
        size="md"
      >
        <form onSubmit={handleCreateCompany} className="space-y-4">
          <div>
            <label className="form-label">Company Name</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Acme Corp"
              value={newCompany.name}
              onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Industry</label>
              <input
                type="text"
                className="form-input"
                placeholder="Software / FinTech"
                value={newCompany.industry}
                onChange={(e) => setNewCompany({ ...newCompany, industry: e.target.value })}
              />
            </div>
            <div>
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="City, State"
                value={newCompany.location}
                onChange={(e) => setNewCompany({ ...newCompany, location: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Website</label>
              <input
                type="text"
                className="form-input"
                placeholder="https://company.com"
                value={newCompany.website}
                onChange={(e) => setNewCompany({ ...newCompany, website: e.target.value })}
              />
            </div>
            <div>
              <label className="form-label">Workforce Size</label>
              <select
                className="form-select"
                value={newCompany.size}
                onChange={(e) => setNewCompany({ ...newCompany, size: e.target.value })}
              >
                <option value="50-200">50-200 employees</option>
                <option value="500-1,000">500-1,000 employees</option>
                <option value="1,000-5,000">1,000-5,000 employees</option>
                <option value="10,000+">10,000+ employees</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" type="button" onClick={() => setAddModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Company</Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default CompanyManagement;
