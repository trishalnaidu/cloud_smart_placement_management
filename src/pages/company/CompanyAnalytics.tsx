import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { analyticsData } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import { TrendingUp, Users, Award, Clock } from 'lucide-react';

const CompanyAnalytics: React.FC = () => {
  const { theme } = useTheme();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Recruitment Analytics</h1>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-0.5">Data-driven insights into your campus recruitment performance</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Applications', value: '1,847', change: '+23%', icon: <Users className="w-5 h-5 text-violet-600 dark:text-violet-400" />, bg: 'bg-violet-50 dark:bg-violet-950/40' },
            { label: 'Offer Acceptance Rate', value: '87%', change: '+5%', icon: <Award className="w-5 h-5 text-green-600 dark:text-emerald-400" />, bg: 'bg-green-50 dark:bg-emerald-950/40' },
            { label: 'Avg Time to Hire', value: '18 days', change: '-3 days', icon: <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-50 dark:bg-blue-950/40' },
            { label: 'Campus Conversion', value: '14.2%', change: '+2.1%', icon: <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />, bg: 'bg-amber-50 dark:bg-amber-950/40' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4">
              <div className={`${s.bg} p-2.5 rounded-xl w-fit mb-3`}>{s.icon}</div>
              <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{s.value}</p>
              <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{s.label}</p>
              <p className="text-xs text-green-600 dark:text-emerald-400 mt-1 font-medium">{s.change} vs last year</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Applications & Hires Trend</h3>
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
                <Line type="monotone" dataKey="applications" stroke="#7c3aed" strokeWidth={2} name="Applications" />
                <Line type="monotone" dataKey="placed" stroke="#10b981" strokeWidth={2} name="Hires" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Package Offered Distribution</h3>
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
                <Bar dataKey="count" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Offers" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:col-span-2">
            <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Hires by Branch</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={analyticsData.branchPlacement}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#f0f0f0'} />
                <XAxis dataKey="branch" tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <YAxis tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }} stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
                    color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                    borderRadius: '0.75rem',
                  }}
                />
                <Bar dataKey="placed" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Hired" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CompanyAnalytics;