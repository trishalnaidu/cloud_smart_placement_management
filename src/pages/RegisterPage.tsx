import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cloud, Eye, EyeOff, AlertCircle, GraduationCap, Building2, Briefcase, ShieldCheck, CheckCircle } from 'lucide-react';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { UserRole } from '../types';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('student');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', institution: '', branch: '', graduationYear: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (!form.name || !form.email) { setError('Please fill required fields.'); return; }
    setError('');
    setStep(2);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    navigate('/login');
  };

  const roles: { value: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
    { value: 'student', label: 'Student', icon: <GraduationCap className="w-5 h-5" />, desc: 'Looking for placement opportunities' },
    { value: 'institution', label: 'Institution', icon: <Building2 className="w-5 h-5" />, desc: 'TPO / Placement Officer' },
    { value: 'company', label: 'Company', icon: <Briefcase className="w-5 h-5" />, desc: 'Hiring manager / HR team' },
    { value: 'admin', label: 'Admin', icon: <ShieldCheck className="w-5 h-5" />, desc: 'Platform administrator' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Top bar with home and theme toggle */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1">
            ← Home
          </Link>
          <ThemeToggle />
        </div>

        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="bg-blue-500 p-2.5 rounded-xl shadow-md"><Cloud className="w-6 h-6 text-white" /></div>
            <span className="text-white font-bold text-xl tracking-tight">CloudSmart</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mt-1">Create Account</h1>
          <p className="text-gray-400 text-sm">Join enterprise placement network</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-8 border border-gray-100 dark:border-slate-800 transition-colors">
          {/* Progress Steps */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2].map(s => (
              <React.Fragment key={s}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-400'}`}>
                  {step > s ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 2 && <div className={`flex-1 h-1 rounded-full transition-all ${step > s ? 'bg-blue-600' : 'bg-gray-100 dark:bg-slate-800'}`} />}
              </React.Fragment>
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/50 rounded-lg flex items-center gap-2 text-red-700 dark:text-red-400 text-sm">
              <AlertCircle className="w-4 h-4" /> {error}
            </div>
          )}

          {step === 1 ? (
            <div className="space-y-4">
              <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Select Your Role</h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {roles.map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      role === r.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                        : 'border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className={`mb-2 ${role === r.value ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>{r.icon}</div>
                    <p className={`font-semibold text-sm ${role === r.value ? 'text-blue-700 dark:text-blue-300' : 'text-gray-800 dark:text-slate-200'}`}>{r.label}</p>
                    <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
              <div>
                <label className="form-label">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} className="form-input" placeholder="Your full name" required />
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} className="form-input" placeholder="your@email.com" required />
              </div>
              <div>
                <label className="form-label">Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="form-input" placeholder="+91 00000 00000" />
              </div>
              <button onClick={handleNext} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm">
                Continue →
              </button>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <h2 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Account Security</h2>
              {role === 'student' && (
                <>
                  <div>
                    <label className="form-label">Institution</label>
                    <input name="institution" value={form.institution} onChange={handleChange} className="form-input" placeholder="Your college/university" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="form-label">Branch</label>
                      <select name="branch" value={form.branch} onChange={handleChange} className="form-select">
                        <option value="">Select Branch</option>
                        {['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Information Technology', 'Electrical'].map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Graduation Year</label>
                      <select name="graduationYear" value={form.graduationYear} onChange={handleChange} className="form-select">
                        <option value="">Year</option>
                        {[2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>
                </>
              )}
              <div>
                <label className="form-label">Password *</label>
                <div className="relative">
                  <input name="password" type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange} className="form-input pr-10" placeholder="Min 8 characters" required />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="form-label">Confirm Password *</label>
                <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="form-input" placeholder="Repeat password" required />
              </div>
              <div className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-slate-800/60 rounded-lg">
                <input type="checkbox" id="consent" required className="mt-0.5" />
                <label htmlFor="consent" className="text-xs text-gray-600 dark:text-slate-300">
                  I agree to the <a href="#" className="text-blue-600 dark:text-blue-400">Terms of Service</a> and <a href="#" className="text-blue-600 dark:text-blue-400">Privacy Policy</a>. I consent to data processing for placement purposes.
                </label>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300 font-semibold py-3 rounded-xl transition-colors">
                  ← Back
                </button>
                <button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm">
                  {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Create Account'}
                </button>
              </div>
            </form>
          )}

          <p className="text-center text-sm text-gray-600 dark:text-slate-400 mt-6">
            Already have an account? <Link to="/login" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;