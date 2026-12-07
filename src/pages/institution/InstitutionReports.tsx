import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { analyticsData } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, Users, Award, Briefcase } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

const InstitutionReports: React.FC = () => {
  const { theme } = useTheme();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Placement Reports</h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Analytics and reports for the 2024-25 placement season</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Placed', value: '415', icon: <Award className="w-5 h-5 text-green-600 dark:text-emerald-400" />, bg: 'bg-green-50 dark:bg-emerald-950/40', change: '+23 from last year' },
            { label: 'Avg Package', value: '₹14.2 LPA', icon: <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-50 dark:bg-blue-950/40', change: '+₹2.1 LPA increase' },
            { label: 'Companies Visited', value: '48', icon: <Briefcase className="w-5 h-5 text-violet-600 dark:text-violet-400" />, bg: 'bg-violet-50 dark:bg-violet-950/40', change: '+8 new companies' },
            { label: 'Highest Package', value: '₹65 LPA', icon: <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />, bg: 'bg-amber-50 dark:bg-amber-950/40', change: 'Google India' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4">
              <div className={`${s.bg} p-2.5 rounded-xl w-fit mb-3`}>{s.icon}</div>
              <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{s.value}</p>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{s.label}</p>
              <p className="text-xs text-green-600 dark:text-emerald-400 mt-1 font-medium">{s.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Monthly Placement Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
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
                <Legend />
                <Line type="monotone" dataKey="placed" stroke="#3b82f6" strokeWidth={2} name="Placed" dot={{ fill: '#3b82f6', r: 4 }} />
                <Line type="monotone" dataKey="applications" stroke={theme === 'dark' ? '#a78bfa' : '#8b5cf6'} strokeWidth={2} name="Applications" dot={{ fill: '#8b5cf6', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Package Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={analyticsData.packageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#f0f0f0'} />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <YAxis tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                    color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                    borderRadius: '0.75rem',
                  }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} name="Students" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Top Hiring Companies</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={analyticsData.companyWiseHires} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#f0f0f0'} />
                <XAxis type="number" tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <YAxis dataKey="company" type="category" tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} width={70} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                    color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                    borderRadius: '0.75rem',
                  }}
                />
                <Bar dataKey="hires" fill="#10b981" radius={[0, 4, 4, 0]} name="Hires" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Branch-wise Placement %</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={analyticsData.branchPlacement} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="placed">
                  {analyticsData.branchPlacement.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                    color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                    borderRadius: '0.75rem',
                  }}
                  formatter={(val, _name, props: any) => [val, props?.payload?.branch]}
                />
                <Legend formatter={(_, entry: any) => entry?.payload?.branch} iconSize={10} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InstitutionReports;