import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { mockStudents, mockCompanies, mockInstitutions, analyticsData } from '../../data/mockData';
import { statusBadge } from '../../components/ui/Badge';
import { useTheme } from '../../context/ThemeContext';
import {
  Users, Building2, GraduationCap, TrendingUp, AlertCircle,
  CheckCircle2, Activity, Shield, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';

const AdminDashboard: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const gridStroke = isDark ? '#334155' : '#f1f5f9';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0f172a' : '#ffffff',
    borderColor: isDark ? '#334155' : '#e2e8f0',
    borderRadius: '0.75rem',
    color: isDark ? '#f8fafc' : '#0f172a',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  };

  const pendingInstitutions = mockInstitutions.filter(i => i.status === 'pending').length;
  const pendingCompanies = mockCompanies.filter(c => c.status === 'pending').length;
  const unverifiedStudents = mockStudents.filter(s => !s.verified).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-blue-400 text-sm font-semibold tracking-wide">Super Administrator Console</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight">System Oversight & Global Governance</h1>
              <p className="text-gray-400 text-sm mt-1">Cross-institutional placement synchronization and compliance audit center.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
              {pendingInstitutions > 0 && (
                <Link
                  to="/admin/institutions"
                  className="bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 rounded-lg px-3.5 py-2 flex items-center gap-2 text-amber-300 transition-colors"
                >
                  <AlertCircle className="w-4 h-4" />
                  {pendingInstitutions} colleges pending approval
                </Link>
              )}
              {pendingCompanies > 0 && (
                <Link
                  to="/admin/companies"
                  className="bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/40 rounded-lg px-3.5 py-2 flex items-center gap-2 text-orange-300 transition-colors"
                >
                  <AlertCircle className="w-4 h-4" />
                  {pendingCompanies} recruiters pending
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Students"
            value={(mockStudents.length * 1000 + 234).toLocaleString()}
            change="+1,234 this month"
            changeType="increase"
            icon={<Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
            iconBg="bg-blue-50 dark:bg-blue-950/60"
          />
          <StatCard
            title="Affiliated Colleges"
            value={mockInstitutions.length + 175}
            description={`${pendingInstitutions} pending vetting`}
            icon={<GraduationCap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
            iconBg="bg-indigo-50 dark:bg-indigo-950/60"
          />
          <StatCard
            title="Corporate Recruiters"
            value={mockCompanies.length + 1194}
            change="+24 this season"
            changeType="increase"
            icon={<Building2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />}
            iconBg="bg-violet-50 dark:bg-violet-950/60"
          />
          <StatCard
            title="Offers Confirmed (YTD)"
            value="47,832"
            change="+12.4% YoY"
            changeType="increase"
            icon={<TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
            iconBg="bg-emerald-50 dark:bg-emerald-950/60"
          />
        </div>

        {/* Action Required Alert Banners */}
        {(pendingInstitutions > 0 || pendingCompanies > 0 || unverifiedStudents > 0) && (
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-3 flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Administrative Action Queue
            </h3>
            <div className="space-y-2">
              {pendingInstitutions > 0 && (
                <div className="flex items-center justify-between p-3.5 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                      {pendingInstitutions} university/institution affiliate(s) awaiting accreditation review
                    </span>
                  </div>
                  <Link to="/admin/institutions" className="text-xs text-amber-800 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1">
                    Review <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
              {pendingCompanies > 0 && (
                <div className="flex items-center justify-between p-3.5 bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-orange-900 dark:text-orange-200 font-medium">
                      {pendingCompanies} enterprise employer(s) awaiting campus recruitment authorization
                    </span>
                  </div>
                  <Link to="/admin/companies" className="text-xs text-orange-800 dark:text-orange-400 font-semibold hover:underline flex items-center gap-1">
                    Review <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
              {unverifiedStudents > 0 && (
                <div className="flex items-center justify-between p-3.5 bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-xl">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-blue-900 dark:text-blue-200 font-medium">
                      {unverifiedStudents} candidates pending institution verification audit
                    </span>
                  </div>
                  <Link to="/admin/users" className="text-xs text-blue-800 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1">
                    Inspect <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base mb-4">Monthly Placement Velocity</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={analyticsData.placementTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" tick={{ fill: tickColor, fontSize: 12 }} />
                <YAxis tick={{ fill: tickColor, fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="placed" stroke="#2563eb" strokeWidth={2.5} name="Offers Confirmed" dot={{ fill: '#2563eb', r: 4 }} />
                <Line type="monotone" dataKey="applications" stroke="#818cf8" strokeWidth={1.5} name="Applications" strokeDasharray="4 2" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base mb-4">Top Volume Employers (Pan-India)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={analyticsData.companyWiseHires} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis type="number" tick={{ fill: tickColor, fontSize: 12 }} />
                <YAxis dataKey="company" type="category" tick={{ fill: tickColor, fontSize: 11 }} width={70} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="hires" fill="#4f46e5" radius={[0, 6, 6, 0]} name="Candidates Hired" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity and System Health */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">Key Institution Partners</h3>
              <Link to="/admin/institutions" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">All</Link>
            </div>
            <div className="space-y-2.5">
              {mockInstitutions.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {item.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-900 dark:text-slate-100 truncate">{item.name}</p>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 truncate">{item.location}</p>
                    </div>
                  </div>
                  {statusBadge(item.status)}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm">Verified Recruiter Fleet</h3>
              <Link to="/admin/companies" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">All</Link>
            </div>
            <div className="space-y-2.5">
              {mockCompanies.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {item.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-900 dark:text-slate-100 truncate">{item.name}</p>
                      <p className="text-[11px] text-gray-500 dark:text-slate-400 truncate">{item.industry}</p>
                    </div>
                  </div>
                  {statusBadge(item.status)}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm mb-3">Core Infrastructure Status</h3>
            <div className="space-y-2.5">
              {[
                { label: 'REST API Gateway', value: 'Operational (99.98%)', color: 'text-emerald-600 dark:text-emerald-400' },
                { label: 'Avg Latency', value: '42ms', color: 'text-blue-600 dark:text-blue-400' },
                { label: 'Active Concurrent Users', value: '3,842', color: 'text-violet-600 dark:text-violet-400' },
                { label: 'Security Threats', value: '0 Critical', color: 'text-emerald-600 dark:text-emerald-400' },
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between text-xs">
                  <span className="text-gray-500 dark:text-slate-400">{m.label}</span>
                  <span className={`font-semibold ${m.color}`}>{m.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" /> All cluster nodes synchronized
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
