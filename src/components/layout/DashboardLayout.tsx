import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';
import { ThemeToggle } from '../ui/ThemeToggle';
import {
  LayoutDashboard, User, BookOpen, FileText, Briefcase, ClipboardList, Bell,
  Users, ShieldCheck, Calendar, BarChart3, Building2, Settings,
  LogOut, Menu, X, ChevronDown, Cloud, GraduationCap,
  TrendingUp, UserCheck, Award, ArrowRightLeft
} from 'lucide-react';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const navItems: Record<string, NavItem[]> = {
  student: [
    { label: 'Dashboard', to: '/student', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'My Profile', to: '/student/profile', icon: <User className="w-4 h-4" /> },
    { label: 'Academic Details', to: '/student/academic', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Resume', to: '/student/resume', icon: <FileText className="w-4 h-4" /> },
    { label: 'Browse Jobs', to: '/student/jobs', icon: <Briefcase className="w-4 h-4" /> },
    { label: 'My Applications', to: '/student/applications', icon: <ClipboardList className="w-4 h-4" /> },
    { label: 'Notifications', to: '/student/notifications', icon: <Bell className="w-4 h-4" /> },
  ],
  institution: [
    { label: 'Dashboard', to: '/institution', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Students', to: '/institution/students', icon: <Users className="w-4 h-4" /> },
    { label: 'Verification', to: '/institution/verification', icon: <ShieldCheck className="w-4 h-4" /> },
    { label: 'Recruitment Drives', to: '/institution/drives', icon: <Calendar className="w-4 h-4" /> },
    { label: 'Reports', to: '/institution/reports', icon: <BarChart3 className="w-4 h-4" /> },
  ],
  company: [
    { label: 'Dashboard', to: '/company', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Company Profile', to: '/company/profile', icon: <Building2 className="w-4 h-4" /> },
    { label: 'Post Jobs', to: '/company/jobs', icon: <Briefcase className="w-4 h-4" /> },
    { label: 'Candidates', to: '/company/candidates', icon: <UserCheck className="w-4 h-4" /> },
    { label: 'Applications', to: '/company/applications', icon: <ClipboardList className="w-4 h-4" /> },
    { label: 'Analytics', to: '/company/analytics', icon: <TrendingUp className="w-4 h-4" /> },
  ],
  admin: [
    { label: 'Dashboard', to: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'User Management', to: '/admin/users', icon: <Users className="w-4 h-4" /> },
    { label: 'Institutions', to: '/admin/institutions', icon: <GraduationCap className="w-4 h-4" /> },
    { label: 'Companies', to: '/admin/companies', icon: <Building2 className="w-4 h-4" /> },
    { label: 'Audit Logs', to: '/admin/audit-logs', icon: <DatabaseIcon className="w-4 h-4" /> },
    { label: 'Analytics', to: '/admin/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Settings', to: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  ],
};

function DatabaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
      <path d="M3 12A9 3 0 0 0 21 12"/>
    </svg>
  );
}

const roleColors: Record<string, string> = {
  student: 'from-blue-600 to-blue-700',
  institution: 'from-indigo-600 to-indigo-700',
  company: 'from-violet-600 to-violet-700',
  admin: 'from-slate-700 to-slate-800',
};

const roleLabels: Record<string, string> = {
  student: 'Student Portal',
  institution: 'Institution Portal',
  company: 'Company Portal',
  admin: 'Super Admin',
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const role = user?.role || 'student';
  const items = navItems[role] || [];
  const gradient = roleColors[role];
  const roleLabel = roleLabels[role];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800 transition-colors">
      {/* Brand Header */}
      <div className={cn('px-5 py-5 bg-gradient-to-br flex-shrink-0', gradient)}>
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-xs p-2 rounded-xl">
            <Cloud className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight">CloudSmart</span>
            <p className="text-white/80 text-xs font-medium">{roleLabel}</p>
          </div>
        </Link>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to.split('/').length === 2}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'sidebar-link',
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white'
              )
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Info & Quick Switcher */}
      <div className="p-3 border-t border-gray-100 dark:border-slate-800 flex-shrink-0 relative">
        <div
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800/80 cursor-pointer transition-colors"
          onClick={() => setUserMenuOpen(!userMenuOpen)}
        >
          <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0 shadow-sm bg-gradient-to-br', gradient)}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-slate-100 truncate">{user?.name || 'Demo User'}</p>
            <p className="text-xs text-gray-500 dark:text-slate-400 truncate">{user?.email || 'user@demo.com'}</p>
          </div>
          <ChevronDown className={cn('w-4 h-4 text-gray-400 transition-transform flex-shrink-0', userMenuOpen && 'rotate-180')} />
        </div>

        {userMenuOpen && (
          <div className="absolute bottom-16 left-3 right-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl shadow-xl p-1.5 z-50 animate-fade-in space-y-1">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
              Switch Portal View
            </div>
            <div className="grid grid-cols-2 gap-1 pb-1 border-b border-gray-100 dark:border-slate-800">
              <Link to="/student" onClick={() => setUserMenuOpen(false)} className="px-2 py-1 text-xs rounded hover:bg-blue-50 dark:hover:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium">Student</Link>
              <Link to="/institution" onClick={() => setUserMenuOpen(false)} className="px-2 py-1 text-xs rounded hover:bg-indigo-50 dark:hover:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-medium">Institution</Link>
              <Link to="/company" onClick={() => setUserMenuOpen(false)} className="px-2 py-1 text-xs rounded hover:bg-violet-50 dark:hover:bg-violet-950 text-violet-600 dark:text-violet-400 font-medium">Company</Link>
              <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="px-2 py-1 text-xs rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">Admin</Link>
            </div>
            {role === 'student' && (
              <Link
                to="/student/profile"
                onClick={() => setUserMenuOpen(false)}
                className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <User className="w-3.5 h-3.5" />
                Edit Profile
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden transition-colors">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shadow-sidebar flex-shrink-0 z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex animate-fade-in">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 h-full shadow-2xl flex flex-col z-10 animate-slide-in">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between px-4 lg:px-6 flex-shrink-0 z-10 transition-colors">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400">
              <Cloud className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="font-semibold text-gray-900 dark:text-slate-100">CloudSmart</span>
              <span>/</span>
              <span className="font-medium text-gray-700 dark:text-slate-300">{roleLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Role indicator badge */}
            <div className={cn('h-8 px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold text-white shadow-xs bg-gradient-to-r', gradient)}>
              <Award className="w-3.5 h-3.5" />
              <span>{roleLabel}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-slate-50 dark:bg-slate-950 transition-colors">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
