import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Cloud, Eye, EyeOff, AlertCircle, GraduationCap, Building2, Briefcase, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '../components/ui/ThemeToggle';

const roles: { value: UserRole; label: string; icon: React.ReactNode; color: string; demo: string }[] = [
  { value: 'student', label: 'Student', icon: <GraduationCap className="w-4 h-4" />, color: 'border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300', demo: 'student@demo.com' },
  { value: 'institution', label: 'Institution', icon: <Building2 className="w-4 h-4" />, color: 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300', demo: 'institution@demo.com' },
  { value: 'company', label: 'Company', icon: <Briefcase className="w-4 h-4" />, color: 'border-violet-500 bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300', demo: 'company@demo.com' },
  { value: 'admin', label: 'Super Admin', icon: <ShieldCheck className="w-4 h-4" />, color: 'border-slate-500 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200', demo: 'admin@demo.com' },
];

const roleRedirects: Record<UserRole, string> = {
  student: '/student',
  institution: '/institution',
  company: '/company',
  admin: '/admin',
};

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>((searchParams.get('role') as UserRole) || 'student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setError('');
    try {
      await login(email, password, selectedRole);
      navigate(roleRedirects[selectedRole]);
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: UserRole, demoEmail: string) => {
    setLoading(true);
    setError('');
    try {
      await login(demoEmail, 'demo123', role);
      navigate(roleRedirects[role]);
    } catch {
      setError('Demo login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Top bar with home and theme toggle */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
            ← Home
          </Link>
          <ThemeToggle />
        </div>

        {/* Logo */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="bg-blue-500 p-2.5 rounded-xl shadow-md">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">CloudSmart</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mt-1">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to your enterprise placement portal</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-slate-800 transition-colors">
          {/* Role Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Select Portal</label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map((role) => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${selectedRole === role.value
                      ? role.color + ' border-current'
                      : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:border-gray-300 dark:hover:border-slate-700'
                    }`}
                >
                  {role.icon}
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 rounded-lg flex items-center gap-2 text-red-700 dark:text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-input pr-10"
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm"
            >
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Sign In'}
            </button>
          </form>

          {/* Demo Login */}
          <div className="mt-6 pt-6 border-t border-gray-100 dark:border-slate-800">
            <p className="text-xs text-center text-gray-500 dark:text-slate-400 mb-3 font-medium">🎮 QUICK DEMO ACCESS</p>
            <div className="grid grid-cols-2 gap-2">
              {roles.map((role) => (
                <button
                  key={role.value}
                  onClick={() => handleDemoLogin(role.value, role.demo)}
                  disabled={loading}
                  className="text-xs py-2 px-3 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300 transition-colors disabled:opacity-50 font-medium flex items-center gap-1.5"
                >
                  {role.icon}
                  {role.label} Demo
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-gray-600 dark:text-slate-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;