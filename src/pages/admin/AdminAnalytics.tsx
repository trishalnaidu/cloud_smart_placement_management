import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { analyticsData } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  TrendingUp, Building2, DollarSign, Download, Calendar, Award, CheckCircle2
} from 'lucide-react';
import { Button } from '../../components/ui/Button';

const COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#dc2626', '#0891b2'];

export const AdminAnalytics: React.FC = () => {
  const { theme } = useTheme();
  const [downloadSuccess, setDownloadSuccess] = useState(false);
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

  const handleExport = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">Platform Analytics & Intelligence</h1>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              Cross-institution placement performance metrics, salary distributions, and hiring trends.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Button variant="secondary" icon={<Calendar className="w-4 h-4" />}>
              Academic Year: 2024-25
            </Button>
            <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>
              Export Full Report (PDF)
            </Button>
          </div>
        </div>

        {downloadSuccess && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl flex items-center gap-2 animate-fade-in shadow-xs text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            Comprehensive Placement Intelligence Report exported successfully!
          </div>
        )}

        {/* Top KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Cumulative Offers Released', val: '52,480', delta: '+14.2% YoY', icon: <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />, bg: 'bg-blue-50 dark:bg-blue-950/60' },
            { label: 'Average CTC (Pan-India)', val: '₹11.8 LPA', delta: '+8.4% YoY', icon: <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
            { label: 'Participating Recruiter Tier', val: '1,280+', delta: '+120 this season', icon: <Building2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />, bg: 'bg-violet-50 dark:bg-violet-950/60' },
            { label: 'System Placement Ratio', val: '91.4%', delta: '+3.1% higher', icon: <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />, bg: 'bg-amber-50 dark:bg-amber-950/60' },
          ].map((kpi, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-4 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-500 dark:text-slate-400">{kpi.label}</span>
                <div className={`p-2 rounded-lg ${kpi.bg}`}>{kpi.icon}</div>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-slate-100">{kpi.val}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">{kpi.delta}</div>
            </div>
          ))}
        </div>

        {/* Major Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Placement Trajectory vs Applications */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">Placement Trajectory vs Applications</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">Monthly conversion rate throughout the placement cycle</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={analyticsData.placementTrend}>
                <defs>
                  <linearGradient id="colorPlaced" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0.02}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" tick={{ fill: tickColor, fontSize: 12 }} />
                <YAxis tick={{ fill: tickColor, fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="applications" stroke="#6366f1" fillOpacity={1} fill="url(#colorApps)" name="Applications" />
                <Area type="monotone" dataKey="placed" stroke="#2563eb" fillOpacity={1} fill="url(#colorPlaced)" name="Selected Students" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 2: Salary Compensation Tiers */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">Annual CTC Package Distribution</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">Number of offers categorized by compensation bracket</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={analyticsData.packageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="range" tick={{ fill: tickColor, fontSize: 11 }} />
                <YAxis tick={{ fill: tickColor, fontSize: 12 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} name="Candidate Offers" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Major Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart 3: Top Enterprise Employers */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:col-span-2 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">Highest Volume Campus Recruiters</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">Companies with maximum total verified placements</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={analyticsData.companyWiseHires} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis type="number" tick={{ fill: tickColor, fontSize: 12 }} />
                <YAxis dataKey="company" type="category" tick={{ fill: tickColor, fontSize: 12 }} width={80} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="hires" fill="#059669" radius={[0, 6, 6, 0]} name="Offers Confirmed" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 4: Department Placement % */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-slate-100">Department Placement %</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">Distribution across major engineering streams</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={analyticsData.branchPlacement}
                  dataKey="placed"
                  nameKey="branch"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={3}
                >
                  {analyticsData.branchPlacement.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '11px', color: tickColor }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminAnalytics;
