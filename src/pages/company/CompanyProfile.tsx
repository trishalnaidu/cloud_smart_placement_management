import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { mockCompanies } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import {
  Building2, Globe, Mail, Phone, MapPin, Users, Edit3, Save,
  CheckCircle2, Briefcase, ShieldCheck
} from 'lucide-react';

export const CompanyProfile: React.FC = () => {
  const company = mockCompanies[0]; // Google India mock
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState(() => {
    const cached = localStorage.getItem('cspm_company_profile');
    if (cached) {
      try { return JSON.parse(cached); } catch { /* ignore */ }
    }
    return {
      name: company.name,
      industry: company.industry,
      location: company.location,
      website: company.website,
      size: company.size,
      description: company.description,
      contactPerson: company.contactPerson,
      email: company.email,
      phone: company.phone,
      hiringDomains: 'Cloud Computing, AI/ML, Full Stack Web, Systems Engineering, Data Analytics',
      benefits: 'Competitive CTC, Relocation Allowance, Health Insurance, Stock Units (RSUs), Learning Stipend',
    };
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('cspm_company_profile', JSON.stringify(form));
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Company Profile</h1>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              Manage your enterprise identity, campus recruiter contacts, and hiring preferences.
            </p>
          </div>
          <div>
            {!editing ? (
              <Button onClick={() => setEditing(true)} icon={<Edit3 className="w-4 h-4" />}>
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} icon={<Save className="w-4 h-4" />}>
                  Save Changes
                </Button>
              </div>
            )}
          </div>
        </div>

        {saved && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm">Company profile updated successfully!</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">Updated information is now saved and visible to eligible candidate streams.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Brand & Quick Stats */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 text-center">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-black text-3xl flex items-center justify-center mx-auto shadow-md mb-4">
                {form.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">{form.name}</h2>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{form.industry}</p>
              
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Verified Campus Partner
              </div>

              <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-5 grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-center">
                  <div className="text-xl font-bold text-gray-900 dark:text-slate-100">{company.jobsPosted}</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Active Drives</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-lg text-center">
                  <div className="text-xl font-bold text-violet-600 dark:text-violet-400">{company.hiresThisYear}</div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Placed Candidates</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-2">Corporate Contacts</h3>
              
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-300">
                <Globe className="w-4 h-4 text-gray-400" />
                <a href={`https://${form.website}`} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                  {form.website}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>{form.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-300">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{form.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{form.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-300">
                <Users className="w-4 h-4 text-gray-400" />
                <span>{form.size} employees</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editable Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-4 pb-2 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                Organization Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Company Name</label>
                  {editing ? (
                    <input
                      type="text"
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.name}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">Industry Domain</label>
                  {editing ? (
                    <input
                      type="text"
                      className="form-input"
                      value={form.industry}
                      onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.industry}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">Headquarters / Primary Office</label>
                  {editing ? (
                    <input
                      type="text"
                      className="form-input"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.location}</p>
                  )}
                </div>

                <div>
                  <label className="form-label">Organization Size</label>
                  {editing ? (
                    <select
                      className="form-select"
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                    >
                      <option value="50-200">50-200 employees</option>
                      <option value="200-1000">200-1000 employees</option>
                      <option value="1000-5000">1000-5000 employees</option>
                      <option value="10000+">10,000+ employees</option>
                    </select>
                  ) : (
                    <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.size}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="form-label">About the Company</label>
                  {editing ? (
                    <textarea
                      rows={3}
                      className="form-input resize-none"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed p-3 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.description}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100 mb-4 pb-2 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                Recruitment Program Settings
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="form-label">Campus Hiring Domains</label>
                  {editing ? (
                    <input
                      type="text"
                      className="form-input"
                      value={form.hiringDomains}
                      onChange={(e) => setForm({ ...form, hiringDomains: e.target.value })}
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {form.hiringDomains.split(',').map((domain, i) => (
                        <span key={i} className="text-xs bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 font-medium px-2.5 py-1 rounded-lg border border-violet-200 dark:border-violet-800/40">
                          {domain.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="form-label">Candidate Benefits & Perks Highlights</label>
                  {editing ? (
                    <textarea
                      rows={2}
                      className="form-input resize-none"
                      value={form.benefits}
                      onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-700 dark:text-slate-300 p-3 bg-gray-50 dark:bg-slate-800/60 rounded-lg leading-relaxed">{form.benefits}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="form-label">Primary TPO Contact Person</label>
                    {editing ? (
                      <input
                        type="text"
                        className="form-input"
                        value={form.contactPerson}
                        onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      />
                    ) : (
                      <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.contactPerson}</p>
                    )}
                  </div>

                  <div>
                    <label className="form-label">Official Placement Email</label>
                    {editing ? (
                      <input
                        type="email"
                        className="form-input"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    ) : (
                      <p className="text-sm font-medium text-gray-800 dark:text-slate-200 p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-lg">{form.email}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CompanyProfile;