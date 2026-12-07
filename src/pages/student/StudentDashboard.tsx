import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { Badge, statusBadge } from '../../components/ui/Badge';
import { mockApplications, mockJobs, mockNotifications } from '../../data/mockData';
import { getStudentProfile } from '../../services/studentStore';
import { Student } from '../../types';
import {
  Briefcase, ClipboardList, Bell, TrendingUp, CheckCircle2, Clock, Star,
  ArrowRight, Calendar, Building2, MapPin, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  const [student, setStudent] = useState<Student>(getStudentProfile);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const custom = e as CustomEvent<Student>;
      if (custom.detail) {
        setStudent(custom.detail);
      }
    };
    window.addEventListener('cspm_student_updated', handleUpdate);
    return () => window.removeEventListener('cspm_student_updated', handleUpdate);
  }, []);

  const myApps = mockApplications.filter(a => a.studentId === student.id || a.studentId === 's001');
  const unread = mockNotifications.filter(n => !n.read);
  const eligibleJobs = mockJobs.filter(j =>
    j.eligibility.branches.includes(student.branch) &&
    j.eligibility.minCGPA <= student.cgpa &&
    j.eligibility.maxBacklogs >= student.backlogs
  );

  const appStatusCount = {
    applied: myApps.filter(a => a.status === 'applied').length,
    shortlisted: myApps.filter(a => a.status === 'shortlisted').length,
    interviewed: myApps.filter(a => a.status === 'interviewed').length,
    selected: myApps.filter(a => a.status === 'selected').length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-md">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Hello, {student.name}! 👋</h1>
              <p className="text-blue-100 text-sm mt-1">Track your campus placement journey. {eligibleJobs.length} live drives match your credentials.</p>
              <div className="flex flex-wrap items-center gap-4 mt-3.5">
                <div className="flex items-center gap-1.5 text-xs bg-white/15 px-3 py-1 rounded-full backdrop-blur-xs">
                  <Star className="w-3.5 h-3.5 text-yellow-300" />
                  <span>CGPA: {student.cgpa}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs bg-white/15 px-3 py-1 rounded-full backdrop-blur-xs">
                  <Building2 className="w-3.5 h-3.5 text-blue-200" />
                  <span>{student.institution}</span>
                </div>
                {student.verified ? (
                  <span className="flex items-center gap-1 text-xs bg-emerald-500/80 px-2.5 py-1 rounded-full text-white font-medium">
                    <CheckCircle2 className="w-3 h-3" /> Verified by TPO
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs bg-amber-500/80 px-2.5 py-1 rounded-full text-white font-medium">
                    <Clock className="w-3 h-3" /> Verification Pending
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{student.profileCompletion}%</div>
              <p className="text-blue-100 text-xs mt-0.5">Profile Completion</p>
              <div className="mt-2 w-36 bg-black/20 rounded-full h-2 overflow-hidden">
                <div className="bg-white rounded-full h-2 transition-all duration-500" style={{ width: `${student.profileCompletion}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Eligible Drives"
            value={eligibleJobs.length}
            change={`${eligibleJobs.length} matching`}
            changeType="increase"
            icon={<Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
            iconBg="bg-blue-50 dark:bg-blue-950/60"
          />
          <StatCard
            title="Applications Sent"
            value={myApps.length}
            description="Submitted"
            icon={<ClipboardList className="w-5 h-5 text-violet-600 dark:text-violet-400" />}
            iconBg="bg-violet-50 dark:bg-violet-950/60"
          />
          <StatCard
            title="Shortlisted / In Progress"
            value={appStatusCount.shortlisted + appStatusCount.interviewed}
            change={`${appStatusCount.shortlisted} active`}
            changeType="increase"
            icon={<TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
            iconBg="bg-amber-50 dark:bg-amber-950/60"
          />
          <StatCard
            title="Recruiter Alerts"
            value={unread.length}
            description="Unread notifications"
            icon={<Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
            iconBg="bg-emerald-50 dark:bg-emerald-950/60"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Application Pipeline */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base">Application Funnel</h3>
              <Link to="/student/applications" className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-medium">
                View All <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="p-6">
              {/* Funnel Steps */}
              <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                {[
                  { label: 'Applied', count: appStatusCount.applied, color: 'bg-blue-500', icon: <Clock className="w-3 h-3" /> },
                  { label: 'Shortlisted', count: appStatusCount.shortlisted, color: 'bg-purple-500', icon: <TrendingUp className="w-3 h-3" /> },
                  { label: 'Interviewed', count: appStatusCount.interviewed, color: 'bg-amber-500', icon: <Star className="w-3 h-3" /> },
                  { label: 'Offers Released', count: appStatusCount.selected, color: 'bg-emerald-500', icon: <CheckCircle2 className="w-3 h-3" /> },
                ].map((stage, i) => (
                  <React.Fragment key={stage.label}>
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <div className={`${stage.color} text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm shadow-sm`}>
                        {stage.count}
                      </div>
                      <span className="text-xs text-gray-600 dark:text-slate-400 whitespace-nowrap mt-1">{stage.label}</span>
                    </div>
                    {i < 3 && <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700 min-w-4" />}
                  </React.Fragment>
                ))}
              </div>

              {/* Recent Applications List */}
              <div className="space-y-3">
                {myApps.slice(0, 3).map(app => (
                  <div key={app.id} className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 dark:bg-slate-800/60 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm">
                        {app.company.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-slate-100">{app.jobTitle}</p>
                        <p className="text-xs text-gray-500 dark:text-slate-400">{app.company} • {app.round}</p>
                      </div>
                    </div>
                    {statusBadge(app.status)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications / Alerts Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base">Campus Alerts</h3>
              <Link to="/student/notifications" className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium">All</Link>
            </div>
            <div className="p-4 space-y-3">
              {mockNotifications.map(n => (
                <div
                  key={n.id}
                  className={`p-3 rounded-lg border-l-4 transition-colors ${
                    !n.read
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-l-blue-500'
                      : 'bg-gray-50 dark:bg-slate-800/40 border-l-gray-300 dark:border-l-slate-700'
                  }`}
                >
                  <p className="text-xs font-semibold text-gray-900 dark:text-slate-100">{n.title}</p>
                  <p className="text-xs text-gray-600 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">{n.message}</p>
                  <p className="text-[11px] text-gray-400 dark:text-slate-500 mt-1">{n.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Matching Jobs */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-base">Recommended Positions</h3>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">Matched using branch ({student.branch}) and CGPA ({student.cgpa})</p>
            </div>
            <Link to="/student/jobs" className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-medium">
              Browse All Drives <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {eligibleJobs.slice(0, 3).map(job => (
              <div
                key={job.id}
                className="border border-gray-100 dark:border-slate-800 rounded-xl p-4 hover:border-blue-200 dark:hover:border-blue-800/60 hover:bg-blue-50/20 dark:hover:bg-slate-800/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-xs">
                      {job.company.charAt(0)}
                    </div>
                    <Badge variant="success">{job.type}</Badge>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-slate-100 text-sm mb-1">{job.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mb-2">{job.company}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-slate-400 mb-3">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{job.deadline}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-800">
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{job.package}</span>
                  <Link
                    to="/student/jobs"
                    className="text-xs text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    View & Apply <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
