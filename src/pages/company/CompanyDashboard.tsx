import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { mockJobs, analyticsData } from '../../data/mockData';
import { statusBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { getApplications } from '../../services/applicationStore';
import { useTheme } from '../../context/ThemeContext';
import {
  Briefcase, Users, TrendingUp, CheckCircle2, Plus, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CompanyDashboard: React.FC = () => {
  const { theme } = useTheme();
  const applications = getApplications();
  const companyJobs = mockJobs.slice(0, 3);
  const recentApps = applications.slice(0, 5);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-700 rounded-2xl p-6 text-white shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">G</div>
              <div>
                <h1 className="text-2xl font-bold">Google India</h1>
                <p className="text-violet-100">Technology · Bangalore · 10,000+ employees</p>
                <p className="text-sm text-violet-200 mt-1">campus@google.com</p>
              </div>
            </div>
            <Link to="/company/jobs">
              <Button variant="secondary" icon={<Plus className="w-4 h-4" />}>Post New Job</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Active Jobs" value={companyJobs.length} change="+2 this week" changeType="increase" icon={<Briefcase className="w-5 h-5 text-violet-600" />} iconBg="bg-violet-50 dark:bg-violet-950/40" />
          <StatCard title="Total Applications" value={applications.length} change="+48 this week" changeType="increase" icon={<Users className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50 dark:bg-blue-950/40" />
          <StatCard title="Hires This Year" value="145" change="+12 this month" changeType="increase" icon={<CheckCircle2 className="w-5 h-5 text-green-600" />} iconBg="bg-green-50 dark:bg-emerald-950/40" />
          <StatCard title="Avg Time to Hire" value="18 days" description="Improving trend" icon={<TrendingUp className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50 dark:bg-amber-950/40" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Jobs */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100">Active Job Postings</h3>
              <Link to="/company/jobs" className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">Manage <ChevronRight className="w-3 h-3" /></Link>
            </div>
            <div className="p-4 space-y-3">
              {companyJobs.map(job => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800/60 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-950/60 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-slate-100 text-sm">{job.title}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">{job.location} · {job.type} · {job.package}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900 dark:text-slate-100">{job.applicants}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">applicants</p>
                    </div>
                    {statusBadge(job.status)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100">Recent Applications</h3>
              <Link to="/company/applications" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">All</Link>
            </div>
            <div className="p-4 space-y-3">
              {recentApps.map(app => (
                <div key={app.id} className="flex items-center gap-3 p-2.5 hover:bg-gray-50 dark:hover:bg-slate-800/60 rounded-lg transition-colors">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950/70 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-sm flex-shrink-0">
                    {app.studentName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-slate-100 truncate">{app.studentName}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-400 truncate">{app.jobTitle}</p>
                  </div>
                  {statusBadge(app.status)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Application Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analyticsData.placementTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#f0f0f0'} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
              <YAxis tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                  borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                  color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                  borderRadius: '0.75rem',
                }}
              />
              <Line type="monotone" dataKey="applications" stroke="#7c3aed" strokeWidth={2} name="Applications" dot={{ fill: '#7c3aed', r: 4 }} />
              <Line type="monotone" dataKey="placed" stroke="#10b981" strokeWidth={2} name="Hired" dot={{ fill: '#10b981', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CompanyDashboard;